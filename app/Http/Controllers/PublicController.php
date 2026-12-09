<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Models\Clinic;
use App\Models\Faq;
use App\Models\Page;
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
    private function ar(): bool
    {
        return app()->getLocale() === 'ar';
    }

    private function page(string $component, array $props, array $meta): Response
    {
        return Inertia::render($component, [...$props, 'metaTitle' => $meta['title']])->withViewData(['meta' => $meta]);
    }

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

    private function testimonials()
    {
        return Testimonial::published()->get()->map(fn ($t) => $t->localized(null, ['id', 'name', 'procedure', 'quote', 'rating']));
    }

    private function faqs()
    {
        return Faq::published()->get()->map(fn (Faq $f) => $f->localized(null, ['id', 'question', 'answer']));
    }

    private function postCard(Post $p): array
    {
        return [
            ...$p->localized(null, ['id', 'slug', 'title', 'excerpt', 'category']),
            'cover' => Site::media($p->cover),
            'date' => optional($p->published_at ?? $p->created_at)->toDateString(),
        ];
    }

    private function faqSchema($faqs): array
    {
        return [
            '@context' => 'https://schema.org',
            '@type' => 'FAQPage',
            'mainEntity' => collect($faqs)->map(fn ($f) => ['@type' => 'Question', 'name' => $f['question'], 'acceptedAnswer' => ['@type' => 'Answer', 'text' => $f['answer']]])->values(),
        ];
    }

    public function home()
    {
        return $this->page('public/home', [
            'services' => $this->services(),
            'clinics' => $this->clinics(),
            'testimonials' => $this->testimonials()->take(3)->values(),
            'faqs' => $this->faqs()->take(4)->values(),
            'posts' => Post::published()->take(3)->get()->map(fn ($p) => $this->postCard($p)),
        ], Site::meta());
    }

    public function about()
    {
        return $this->page('public/about', [
            'testimonials' => $this->testimonials()->take(3)->values(),
        ], Site::meta($this->ar() ? 'عن الطبيب' : 'About the surgeon'));
    }

    public function servicesPage()
    {
        return $this->page('public/services', [
            'services' => $this->services(),
            'faqs' => $this->faqs()->take(4)->values(),
        ], Site::meta($this->ar() ? 'التخصصات الجراحية' : 'Surgical specialties'));
    }

    /** Keywords used to match testimonials and journal posts to a specialty. */
    private const SERVICE_KEYWORDS = [
        'laser-anal-surgery' => ['laser', 'hemorrhoid', 'fissure', 'fistula', 'ليزر', 'بواسير', 'شرخ', 'ناسور'],
        'bariatric-surgery' => ['bariatric', 'sleeve', 'bypass', 'weight', 'تكميم', 'تحويل', 'سمنة', 'وزن'],
        'colorectal-surgery' => ['colon', 'colorectal', 'rectal', 'bowel', 'قولون', 'مستقيم'],
        'hernia-surgery' => ['hernia', 'فتق'],
        'gallbladder-surgery' => ['gallbladder', 'gall', 'biliary', 'مرار'],
    ];

    public function service(string $slug)
    {
        $service = Service::published()->where('slug', $slug)->firstOrFail();
        $data = [...$service->localized(), 'image' => Site::media($service->image)];
        foreach (['facts', 'techniques', 'steps', 'recovery', 'faqs'] as $field) {
            $data[$field] = $this->pairs($data[$field] ?? []);
        }

        $keywords = self::SERVICE_KEYWORDS[$slug] ?? [];
        $matches = fn (?string $text) => $text && collect($keywords)->contains(fn ($k) => mb_stripos($text, $k) !== false);

        $testimonials = $this->testimonials();
        $stories = $testimonials->sortByDesc(fn ($t) => $matches($t['procedure'] ?? null))->take(3)->values();

        $posts = Post::published()->get();
        $articles = $posts->sortByDesc(fn (Post $p) => $matches($p->category) || $matches($p->tr('title', 'en')))
            ->take(3)->map(fn (Post $p) => $this->postCard($p))->values();

        $graph = [[
            '@type' => 'MedicalProcedure',
            'name' => $data['title'],
            'description' => $data['excerpt'],
            'url' => url()->current(),
        ]];
        if ($data['faqs']) {
            $graph[] = [
                '@type' => 'FAQPage',
                'mainEntity' => array_map(fn ($f) => [
                    '@type' => 'Question',
                    'name' => $f['title'],
                    'acceptedAnswer' => ['@type' => 'Answer', 'text' => $f['text']],
                ], $data['faqs']),
            ];
        }

        return $this->page('public/service', [
            'service' => $data,
            'services' => $this->services(),
            'clinics' => $this->clinics(),
            'stories' => $stories,
            'articles' => $articles,
        ], Site::meta($data['seo_title'] ?: $data['title'], $data['seo_description'] ?: $data['excerpt'], $data['image'], [
            '@context' => 'https://schema.org',
            '@graph' => $graph,
        ]));
    }

    /** Turn "Title | Text" lines into [{title, text}]. */
    private function pairs(?array $lines): array
    {
        return array_values(array_map(function (string $line) {
            [$title, $text] = array_pad(array_map('trim', explode('|', $line, 2)), 2, '');

            return ['title' => $title, 'text' => $text];
        }, $lines ?? []));
    }

    public function guide()
    {
        return $this->page('public/guide', ['services' => $this->services()], Site::meta($this->ar() ? 'دليل المريض' : 'Patient guide'));
    }

    public function bmi()
    {
        return $this->page('public/bmi', [
            'bariatric' => $this->services()->firstWhere('slug', 'bariatric-surgery'),
        ], Site::meta($this->ar() ? 'حاسبة مؤشر كتلة الجسم' : 'BMI calculator', $this->ar()
            ? 'احسب مؤشر كتلة الجسم واعرف إن كنت مرشحًا لجراحات السمنة.'
            : 'Calculate your body mass index and see whether bariatric surgery may be an option for you.'));
    }

    public function testimonialsPage()
    {
        return $this->page('public/testimonials', [
            'testimonials' => $this->testimonials(),
            'services' => $this->services(),
        ], Site::meta($this->ar() ? 'تجارب المرضى' : 'Patient stories'));
    }

    public function review(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:80'],
            'phone' => ['nullable', 'string', 'max:30'],
            'procedure' => ['nullable', 'string', 'max:120'],
            'quote' => ['required', 'string', 'min:20', 'max:1500'],
            'rating' => ['required', 'integer', 'between:1,5'],
            'website' => ['prohibited'],
        ]);
        $locale = app()->getLocale();

        Testimonial::create([
            'name' => $data['name'],
            'phone' => $data['phone'] ?? null,
            'procedure' => ! empty($data['procedure']) ? [$locale => $data['procedure']] : null,
            'quote' => [$locale => $data['quote']],
            'rating' => $data['rating'],
            'is_published' => false,
            'submitted_online' => true,
            'sort' => 99,
        ]);

        return back()->with('success', 'review');
    }

    public function clinicsPage()
    {
        return $this->page('public/clinics', [
            'clinics' => $this->clinics(),
            'services' => $this->services(),
        ], Site::meta($this->ar() ? 'العيادات' : 'Clinics & locations'));
    }

    public function faq()
    {
        $faqs = $this->faqs();

        return $this->page('public/faq', ['faqs' => $faqs], Site::meta($this->ar() ? 'الأسئلة الشائعة' : 'Frequently asked questions', null, null, $this->faqSchema($faqs)));
    }

    public function bookPage()
    {
        return $this->page('public/book', [
            'clinics' => $this->clinics(),
            'services' => $this->services(),
        ], Site::meta($this->ar() ? 'احجز موعدًا' : 'Book an appointment'));
    }

    public function journal()
    {
        return $this->page('public/journal', [
            'posts' => Post::published()->take(60)->get()->map(fn ($p) => $this->postCard($p)),
        ], Site::meta($this->ar() ? 'المدونة الطبية' : 'Journal'));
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

    public function customPage(string $slug)
    {
        $page = Page::published()->where('slug', $slug)->firstOrFail();
        $data = [...$page->localized(), 'cover' => Site::media($page->cover)];

        return $this->page('public/page', ['page' => $data], Site::meta($data['seo_title'] ?: $data['title'], $data['seo_description'] ?: $data['intro'], $data['cover']));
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
        $static = ['', '/about', '/services', '/patient-guide', '/bmi-calculator', '/testimonials', '/clinics', '/faq', '/book', '/journal'];
        $urls = [];
        foreach (['ar', 'en'] as $l) {
            foreach ($static as $s) {
                $urls[] = url($l.$s);
            }
            foreach (Service::published()->pluck('slug') as $slug) {
                $urls[] = url("$l/services/$slug");
            }
            foreach (Post::published()->pluck('slug') as $slug) {
                $urls[] = url("$l/journal/$slug");
            }
            foreach (Page::published()->pluck('slug') as $slug) {
                $urls[] = url("$l/p/$slug");
            }
        }
        $xml = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
        foreach ($urls as $u) {
            $xml .= '<url><loc>'.e($u).'</loc></url>';
        }

        return response($xml.'</urlset>', 200, ['Content-Type' => 'application/xml']);
    }
}
