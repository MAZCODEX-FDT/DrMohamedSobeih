<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Models\Clinic;
use App\Models\Faq;
use App\Models\GalleryItem;
use App\Models\Post;
use App\Models\Service;
use App\Models\Testimonial;
use App\Support\Site;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class PublicController extends Controller
{
    private function services()
    {
        return Service::published()->get()->map(fn (Service $s) => [
            ...$s->localized(null, ['id', 'slug', 'title', 'excerpt', 'highlights', 'icon']),
            'image' => Site::media($s->image),
        ]);
    }

    private function clinics()
    {
        return Clinic::published()->get()->map(fn (Clinic $c) => $c->localized(null, ['id', 'name', 'address', 'hours', 'phone', 'map_url']));
    }

    private function postCard(Post $p): array
    {
        return [
            ...$p->localized(null, ['id', 'slug', 'title', 'excerpt', 'category']),
            'cover' => Site::media($p->cover),
            'date' => optional($p->published_at ?? $p->created_at)->toDateString(),
        ];
    }

    private function page(string $component, array $props, array $meta): Response
    {
        return Inertia::render($component, [...$props, 'metaTitle' => $meta['title']])->withViewData(['meta' => $meta]);
    }

    public function home()
    {
        $faqs = Faq::published()->get()->map(fn (Faq $f) => $f->localized(null, ['id', 'question', 'answer']));

        $faqSchema = [
            '@context' => 'https://schema.org',
            '@type' => 'FAQPage',
            'mainEntity' => $faqs->map(fn ($f) => ['@type' => 'Question', 'name' => $f['question'], 'acceptedAnswer' => ['@type' => 'Answer', 'text' => $f['answer']]])->values(),
        ];

        return $this->page('public/home', [
            'services' => $this->services(),
            'clinics' => $this->clinics(),
            'testimonials' => Testimonial::published()->get()->map(fn ($t) => $t->localized(null, ['id', 'name', 'procedure', 'quote', 'rating'])),
            'faqs' => $faqs,
            'gallery' => GalleryItem::published()->take(12)->get()->map(fn ($g) => ['id' => $g->id, 'title' => $g->tr('title'), 'category' => $g->category, 'image' => Site::media($g->image)]),
            'posts' => Post::published()->take(3)->get()->map(fn ($p) => $this->postCard($p)),
        ], Site::meta(null, null, null, $faqSchema));
    }

    public function service(string $slug)
    {
        $service = Service::published()->where('slug', $slug)->firstOrFail();
        $data = [...$service->localized(), 'image' => Site::media($service->image)];

        return $this->page('public/service', [
            'service' => $data,
            'services' => $this->services(),
            'clinics' => $this->clinics(),
        ], Site::meta($data['seo_title'] ?: $data['title'], $data['seo_description'] ?: $data['excerpt'], $data['image'], [
            '@context' => 'https://schema.org',
            '@type' => 'MedicalProcedure',
            'name' => $data['title'],
            'description' => $data['excerpt'],
        ]));
    }

    public function journal()
    {
        return $this->page('public/journal', [
            'posts' => Post::published()->paginate(9)->through(fn ($p) => $this->postCard($p)),
        ], Site::meta(app()->getLocale() === 'ar' ? 'المدونة الطبية' : 'Journal'));
    }

    public function post(string $slug)
    {
        $post = Post::published()->where('slug', $slug)->firstOrFail();
        $data = [...$this->postCard($post), 'body' => $post->tr('body'), 'seo_title' => $post->tr('seo_title'), 'seo_description' => $post->tr('seo_description')];

        return $this->page('public/post', [
            'post' => $data,
            'related' => Post::published()->where('id', '!=', $post->id)->take(3)->get()->map(fn ($p) => $this->postCard($p)),
        ], Site::meta($data['seo_title'] ?: $data['title'], $data['seo_description'] ?: $data['excerpt'], $data['cover'], [
            '@context' => 'https://schema.org',
            '@type' => 'MedicalWebPage',
            'headline' => $data['title'],
            'datePublished' => $data['date'],
        ]));
    }

    public function book(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'phone' => ['required', 'string', 'max:30', 'regex:/^[0-9+\s()-]{8,}$/'],
            'email' => ['nullable', 'email', 'max:160'],
            'clinic_id' => ['nullable', Rule::exists('clinics', 'id')],
            'service_id' => ['nullable', Rule::exists('services', 'id')],
            'preferred_date' => ['nullable', 'date', 'after_or_equal:today'],
            'preferred_period' => ['nullable', Rule::in(['morning', 'evening'])],
            'message' => ['nullable', 'string', 'max:2000'],
            'website' => ['prohibited'], // honeypot
        ]);
        unset($data['website']);

        Appointment::create([...$data, 'locale' => app()->getLocale()]);

        return back()->with('success', 'booked');
    }

    public function sitemap()
    {
        $urls = [];
        foreach (['ar', 'en'] as $l) {
            $urls[] = url($l);
            $urls[] = url("$l/journal");
            foreach (Service::published()->pluck('slug') as $slug) {
                $urls[] = url("$l/services/$slug");
            }
            foreach (Post::published()->pluck('slug') as $slug) {
                $urls[] = url("$l/journal/$slug");
            }
        }
        $xml = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
        foreach ($urls as $u) {
            $xml .= '<url><loc>'.e($u).'</loc></url>';
        }

        return response($xml.'</urlset>', 200, ['Content-Type' => 'application/xml']);
    }
}
