<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use App\Support\Site;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class SettingsController extends Controller
{
    /** Setting groups editable from the dashboard, and which keys inside them are uploads. */
    public const GROUPS = [
        'doctor' => ['photo', 'portrait', 'logo'],
        'hero' => [],
        'about' => [],
        'stats' => [],
        'pillars' => [],
        'journey' => [],
        'guide' => [],
        'contact' => [],
        'social' => [],
        'seo' => ['og_image'],
    ];

    public function edit(string $group = 'doctor')
    {
        abort_unless(array_key_exists($group, self::GROUPS), 404);
        $value = Setting::get($group, []);
        $urls = [];
        foreach (self::GROUPS[$group] as $img) {
            $urls[$img] = Site::media($value[$img] ?? null);
        }

        return Inertia::render('admin/settings/index', [
            'group' => $group,
            'groups' => array_keys(self::GROUPS),
            'value' => $value,
            'urls' => $urls,
        ]);
    }

    public function update(Request $request, string $group)
    {
        abort_unless(array_key_exists($group, self::GROUPS), 404);
        $request->validate([
            'value' => ['required', 'json'],
            ...collect(self::GROUPS[$group])->mapWithKeys(fn ($k) => ["files.$k" => ['nullable', 'image', 'max:6144']])->all(),
        ]);
        $value = json_decode($request->input('value'), true);
        $current = Setting::get($group, []);

        foreach (self::GROUPS[$group] as $img) {
            $value[$img] = $current[$img] ?? null;
            if ($request->hasFile("files.$img")) {
                if (! empty($current[$img]) && ! str_starts_with($current[$img], '/')) {
                    Storage::disk('public')->delete($current[$img]);
                }
                $value[$img] = $request->file("files.$img")->store('settings', 'public');
            } elseif ($request->boolean("remove.$img")) {
                $value[$img] = null;
            }
        }

        Setting::put($group, $value);

        return back()->with('success', 'Settings saved.');
    }
}
