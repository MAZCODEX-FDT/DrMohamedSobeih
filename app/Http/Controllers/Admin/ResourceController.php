<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Support\Site;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;

/**
 * Generic schema-driven CRUD for CMS content.
 *
 * Field types: text, textarea, number, switch, select, date, datetime, slug, image,
 * tr-text, tr-textarea, tr-richtext, tr-list (bilingual {en, ar} values).
 */
abstract class ResourceController extends Controller
{
    /** @var class-string<Model> */
    protected string $model;

    protected string $slug;

    protected string $label;

    protected string $singular;

    /** Column keys shown in the table (field names). */
    protected array $columns = [];

    protected string $defaultOrder = 'sort';

    abstract protected function fields(): array;

    protected function meta(): array
    {
        return [
            'slug' => $this->slug,
            'label' => $this->label,
            'singular' => $this->singular,
            'fields' => $this->fields(),
            'columns' => $this->columns,
        ];
    }

    public function index(Request $request)
    {
        $query = $this->model::query();
        if ($q = $request->string('q')->trim()->value()) {
            $searchable = collect($this->fields())->whereIn('type', ['text', 'tr-text', 'slug'])->pluck('name');
            $query->where(function ($w) use ($searchable, $q) {
                foreach ($searchable as $col) {
                    $w->orWhere($col, 'like', "%$q%");
                }
            });
        }
        $query->orderBy($this->defaultOrder, $this->defaultOrder === 'sort' ? 'asc' : 'desc')->orderByDesc('id');

        $images = collect($this->fields())->where('type', 'image')->pluck('name');
        $rows = $query->paginate(20)->withQueryString()->through(function (Model $m) use ($images) {
            $row = $m->toArray();
            foreach ($images as $img) {
                $row[$img] = Site::media($m->$img);
            }

            return $row;
        });

        return Inertia::render('admin/resource/index', [
            'resource' => $this->meta(),
            'rows' => $rows,
            'filters' => ['q' => $request->input('q')],
        ]);
    }

    public function create()
    {
        return Inertia::render('admin/resource/form', ['resource' => $this->meta(), 'record' => null]);
    }

    public function edit(int $id)
    {
        $m = $this->model::findOrFail($id);
        $record = $m->toArray();
        foreach (collect($this->fields())->where('type', 'image')->pluck('name') as $img) {
            $record[$img.'_url'] = Site::media($m->$img);
        }

        return Inertia::render('admin/resource/form', ['resource' => $this->meta(), 'record' => $record]);
    }

    public function store(Request $request)
    {
        $m = new $this->model;
        $this->fill($m, $request);
        $m->save();

        return redirect()->route("admin.{$this->slug}.index")->with('success', "{$this->singular} created.");
    }

    public function update(Request $request, int $id)
    {
        $m = $this->model::findOrFail($id);
        $this->fill($m, $request);
        $m->save();

        return redirect()->route("admin.{$this->slug}.index")->with('success', "{$this->singular} saved.");
    }

    public function destroy(int $id)
    {
        $m = $this->model::findOrFail($id);
        foreach (collect($this->fields())->where('type', 'image')->pluck('name') as $img) {
            if ($m->$img && ! str_starts_with($m->$img, '/')) {
                Storage::disk('public')->delete($m->$img);
            }
        }
        $m->delete();

        return back()->with('success', "{$this->singular} deleted.");
    }

    protected function rules(?Model $m): array
    {
        $rules = [];
        foreach ($this->fields() as $f) {
            $req = ($f['required'] ?? false) ? 'required' : 'nullable';
            $n = $f['name'];
            match ($f['type']) {
                'tr-text' => $rules += ["$n.en" => [$req, 'string', 'max:500'], "$n.ar" => [$req, 'string', 'max:500']],
                'tr-textarea', 'tr-richtext' => $rules += ["$n.en" => [$req, 'string'], "$n.ar" => [$req, 'string']],
                'tr-list' => $rules += [$n => ['nullable', 'array'], "$n.*.en" => ['nullable', 'string', 'max:1000'], "$n.*.ar" => ['nullable', 'string', 'max:1000']],
                'image' => $rules += [$n => [$req === 'required' && $m?->$n ? 'nullable' : $req, 'image', 'max:5120'], "{$n}_remove" => ['nullable', 'boolean']],
                'number' => $rules += [$n => [$req, 'integer', 'min:0', 'max:100000']],
                'switch' => $rules += [$n => ['boolean']],
                'select' => $rules += [$n => [$req, 'in:'.implode(',', array_keys($f['options']))]],
                'date', 'datetime' => $rules += [$n => [$req, 'date']],
                'slug' => $rules += [$n => ['nullable', 'alpha_dash', 'max:160', 'unique:'.(new $this->model)->getTable().",$n".($m?->id ? ",{$m->id}" : '')]],
                default => $rules += [$n => [$req, 'string', 'max:'.($f['type'] === 'textarea' ? 5000 : 255)]],
            };
        }

        return $rules;
    }

    protected function fill(Model $m, Request $request): void
    {
        $data = $request->validate($this->rules($m->exists ? $m : null));
        foreach ($this->fields() as $f) {
            $n = $f['name'];
            switch ($f['type']) {
                case 'image':
                    if ($request->hasFile($n)) {
                        if ($m->$n && ! str_starts_with($m->$n, '/')) {
                            Storage::disk('public')->delete($m->$n);
                        }
                        $m->$n = $request->file($n)->store($this->slug, 'public');
                    } elseif ($request->boolean("{$n}_remove")) {
                        $m->$n = null;
                    }
                    break;
                case 'switch':
                    $m->$n = $request->boolean($n);
                    break;
                case 'slug':
                    $source = $f['from'] ?? 'title';
                    $m->$n = Str::slug($data[$n] ?? '') ?: Str::slug(Arr::get($data, "$source.en") ?: Str::random(8));
                    break;
                case 'tr-list':
                    $m->$n = array_values(array_filter($data[$n] ?? [], fn ($i) => filled($i['en'] ?? null) || filled($i['ar'] ?? null)));
                    break;
                default:
                    if (array_key_exists($n, $data)) {
                        $m->$n = $data[$n];
                    }
            }
        }
    }
}
