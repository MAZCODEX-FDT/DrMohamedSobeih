<?php

namespace Tests\Feature;

use App\Models\Appointment;
use App\Models\Service;
use App\Models\Setting;
use App\Models\Testimonial;
use App\Models\User;
use Database\Seeders\ContentSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class ClinicSiteTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(ContentSeeder::class);
    }

    public function test_root_redirects_to_a_language(): void
    {
        $this->get('/', ['Accept-Language' => 'ar-EG,ar;q=0.9'])->assertRedirect('/ar');
        $this->get('/', ['Accept-Language' => 'fr-FR'])->assertRedirect('/ar');
        $this->get('/', ['Accept-Language' => 'en-US,en;q=0.9'])->assertRedirect('/ar');
    }

    public function test_public_pages_render_in_both_languages_with_seo(): void
    {
        foreach (['ar', 'en'] as $locale) {
            $this->get("/$locale")
                ->assertOk()
                ->assertSee('hreflang="ar"', false)
                ->assertSee('application/ld+json', false)
                ->assertInertia(fn ($page) => $page->component('public/home')->where('locale', $locale)->has('services', 5));

            $this->get("/$locale/services/bariatric-surgery")->assertOk();
            $this->get("/$locale/journal")->assertOk();
            $pages = [
                'about' => 'public/about', 'services' => 'public/services', 'patient-guide' => 'public/guide',
                'bmi-calculator' => 'public/bmi', 'testimonials' => 'public/testimonials',
                'clinics' => 'public/clinics', 'faq' => 'public/faq', 'book' => 'public/book', 'p/privacy-policy' => 'public/page',
            ];
            foreach ($pages as $path => $component) {
                $this->get("/$locale/$path")->assertOk()->assertInertia(fn ($page) => $page->component($component)->has('footerPages', 2));
            }
            $this->get("/$locale/journal/what-to-expect-after-laparoscopic-surgery")->assertOk();
        }
        $this->get('/ar')->assertSee('dir="rtl"', false)->assertSee('د. محمد حسن صبيح', false);
        $this->get('/de')->assertNotFound();
        $this->get('/en/services/missing')->assertNotFound();
    }

    public function test_specialty_page_has_rich_details(): void
    {
        $this->get('/ar/services/bariatric-surgery')->assertOk()
            ->assertSee('FAQPage', false)
            ->assertInertia(fn ($page) => $page->component('public/service')
                ->where('service.facts.0.title', 'مدة العملية')
                ->has('service.candidates', 4)
                ->has('service.techniques', 4)
                ->has('service.steps', 5)
                ->has('service.faqs', 4)
                ->has('stories', 3)
                ->etc());
    }

    public function test_sitemap_lists_pages(): void
    {
        $this->get('/sitemap.xml')->assertOk()->assertSee('/en/services/hernia-surgery', false);
    }

    public function test_patient_can_request_an_appointment(): void
    {
        $service = Service::first();
        $this->post('/ar/appointments', [
            'name' => 'أحمد محمد',
            'phone' => '01012345678',
            'service_id' => $service->id,
            'preferred_period' => 'morning',
        ])->assertRedirect();

        $this->assertDatabaseHas('appointments', ['name' => 'أحمد محمد', 'locale' => 'ar', 'status' => 'new']);
    }

    public function test_patient_review_arrives_unpublished_for_approval(): void
    {
        $this->post('/en/testimonials', ['name' => 'Sara', 'rating' => 5, 'quote' => 'Excellent care from start to finish, thank you.'])->assertRedirect();
        $review = Testimonial::where('name', 'Sara')->firstOrFail();
        $this->assertFalse($review->is_published);
        $this->assertTrue($review->submitted_online);
        $this->get('/en/testimonials')->assertInertia(fn ($page) => $page->has('testimonials', 3));

        $this->post('/en/testimonials', ['name' => 'Bot', 'rating' => 5, 'quote' => 'spam spam spam spam spam', 'website' => 'x'])->assertSessionHasErrors('website');
        $this->get('/sitemap.xml')->assertSee('/ar/patient-guide', false)->assertSee('/en/p/medical-disclaimer', false);
    }

    public function test_booking_is_validated_and_honeypot_blocks_bots(): void
    {
        $this->post('/en/appointments', ['name' => '', 'phone' => 'abc'])->assertSessionHasErrors(['name', 'phone']);
        $this->post('/en/appointments', ['name' => 'Bot', 'phone' => '01012345678', 'website' => 'spam'])->assertSessionHasErrors('website');
        $this->assertSame(0, Appointment::count());
    }

    public function test_admin_requires_login_and_registration_is_disabled(): void
    {
        $this->get('/admin')->assertRedirect('/login');
        $this->get('/register')->assertNotFound();
    }

    public function test_admin_pages_render(): void
    {
        $this->actingAs(User::factory()->create());
        foreach (['/admin', '/admin/appointments', '/admin/services', '/admin/services/create', '/admin/posts', '/admin/testimonials', '/admin/faqs', '/admin/clinics', '/admin/pages', '/admin/pages/create', '/admin/settings/guide', '/admin/settings/doctor', '/admin/settings/stats', '/admin/settings/seo'] as $url) {
            $this->get($url)->assertOk();
        }
        $this->get('/admin/services/'.Service::first()->id.'/edit')->assertOk();
        $this->get('/admin/appointments/export')->assertOk();
    }

    public function test_admin_can_create_and_update_a_service_with_image(): void
    {
        Storage::fake('public');
        $this->actingAs(User::factory()->create());

        $this->post('/admin/services', [
            'title' => ['en' => 'Thyroid Surgery', 'ar' => 'جراحة الغدة الدرقية'],
            'excerpt' => ['en' => 'Short', 'ar' => 'مختصر'],
            'highlights' => [['en' => 'Fast', 'ar' => 'سريع']],
            'image' => UploadedFile::fake()->image('cover.jpg'),
            'is_published' => '1',
            'sort' => 9,
        ])->assertRedirect('/admin/services');

        $service = Service::where('slug', 'thyroid-surgery')->firstOrFail();
        $this->assertSame('جراحة الغدة الدرقية', $service->tr('title', 'ar'));
        $this->assertSame(['سريع'], $service->tr('highlights', 'ar'));
        Storage::disk('public')->assertExists($service->image);

        $this->post("/admin/services/{$service->id}", [
            '_method' => 'put',
            'title' => ['en' => 'Thyroid & Parathyroid', 'ar' => 'الغدة الدرقية'],
            'slug' => 'thyroid-surgery',
            'is_published' => '0',
        ])->assertRedirect('/admin/services');

        $this->assertFalse($service->fresh()->is_published);
        $this->get('/en/services/thyroid-surgery')->assertNotFound();
    }

    public function test_admin_can_manage_bookings(): void
    {
        $this->actingAs(User::factory()->create());
        $a = Appointment::create(['name' => 'Sara', 'phone' => '01000000000']);

        $this->patch("/admin/appointments/{$a->id}", ['status' => 'confirmed', 'admin_notes' => 'Called'])->assertRedirect();
        $this->assertSame('confirmed', $a->fresh()->status);

        $this->delete("/admin/appointments/{$a->id}")->assertRedirect();
        $this->assertModelMissing($a);
    }

    public function test_admin_can_update_settings_and_site_reflects_it(): void
    {
        Storage::fake('public');
        $this->actingAs(User::factory()->create());
        $doctor = Setting::get('doctor');
        $doctor['title'] = ['en' => 'Professor of Surgery', 'ar' => 'أستاذ الجراحة'];

        $this->post('/admin/settings/doctor', [
            'value' => json_encode($doctor),
            'files' => ['photo' => UploadedFile::fake()->image('doc.jpg', 800, 1000)],
        ])->assertRedirect();

        $this->assertNotNull(Setting::get('doctor')['photo']);
        $this->get('/en')->assertInertia(fn ($page) => $page->where('site.doctor.title', 'Professor of Surgery'));
    }
}
