<?php

use App\Http\Controllers\Admin;
use App\Http\Controllers\PublicController;
use App\Http\Middleware\SetLocale;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Root: send visitors to their language (Arabic by default for Egypt).
Route::get('/', function (Request $request) {
    // Arabic unless the browser clearly prefers English.
    $first = strtolower(substr($request->getLanguages()[0] ?? '', 0, 2));
    $preferred = $first === 'en' ? 'en' : 'ar';

    return redirect("/$preferred");
})->name('root');

Route::get('sitemap.xml', [PublicController::class, 'sitemap'])->name('sitemap');

// Admin CMS
Route::middleware(['auth'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', Admin\DashboardController::class)->name('dashboard');

    Route::get('appointments', [Admin\AppointmentController::class, 'index'])->name('appointments.index');
    Route::get('appointments/export', [Admin\AppointmentController::class, 'export'])->name('appointments.export');
    Route::patch('appointments/{appointment}', [Admin\AppointmentController::class, 'update'])->name('appointments.update');
    Route::delete('appointments/{appointment}', [Admin\AppointmentController::class, 'destroy'])->name('appointments.destroy');

    Route::get('settings/{group?}', [Admin\SettingsController::class, 'edit'])->name('settings.edit');
    Route::post('settings/{group}', [Admin\SettingsController::class, 'update'])->name('settings.update');

    foreach ([
        'services' => Admin\ServiceController::class,
        'posts' => Admin\PostController::class,
        'testimonials' => Admin\TestimonialController::class,
        'faqs' => Admin\FaqController::class,
        'clinics' => Admin\ClinicController::class,
        'gallery' => Admin\GalleryController::class,
        'pages' => Admin\PageController::class,
    ] as $slug => $controller) {
        Route::get($slug, [$controller, 'index'])->name("$slug.index");
        Route::get("$slug/create", [$controller, 'create'])->name("$slug.create");
        Route::post($slug, [$controller, 'store'])->name("$slug.store");
        Route::get("$slug/{id}/edit", [$controller, 'edit'])->name("$slug.edit");
        // POST so multipart uploads work; the form also sends _method=put.
        Route::match(['put', 'post'], "$slug/{id}", [$controller, 'update'])->name("$slug.update");
        Route::delete("$slug/{id}", [$controller, 'destroy'])->name("$slug.destroy");
    }
});

// Starter-kit auth redirects to "dashboard"; keep the name pointing at the CMS.
Route::middleware('auth')->get('dashboard', fn () => redirect()->route('admin.dashboard'))->name('dashboard');

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';

// Public bilingual site: /ar/... and /en/...
Route::prefix('{locale}')->where(['locale' => 'ar|en'])->middleware(SetLocale::class)->name('site.')->group(function () {
    Route::get('/', [PublicController::class, 'home'])->name('home');
    Route::get('about', [PublicController::class, 'about'])->name('about');
    Route::get('services', [PublicController::class, 'servicesPage'])->name('services');
    Route::get('services/{slug}', [PublicController::class, 'service'])->name('service');
    Route::get('patient-guide', [PublicController::class, 'guide'])->name('guide');
    Route::get('bmi-calculator', [PublicController::class, 'bmi'])->name('bmi');
    Route::get('gallery', [PublicController::class, 'galleryPage'])->name('gallery');
    Route::get('testimonials', [PublicController::class, 'testimonialsPage'])->name('testimonials');
    Route::post('testimonials', [PublicController::class, 'review'])->middleware('throttle:3,1')->name('review');
    Route::get('clinics', [PublicController::class, 'clinicsPage'])->name('clinics');
    Route::get('faq', [PublicController::class, 'faq'])->name('faq');
    Route::get('book', [PublicController::class, 'bookPage'])->name('book.page');
    Route::get('journal', [PublicController::class, 'journal'])->name('journal');
    Route::get('journal/{slug}', [PublicController::class, 'post'])->name('post');
    Route::get('p/{slug}', [PublicController::class, 'customPage'])->name('page');
    Route::post('appointments', [PublicController::class, 'book'])->middleware('throttle:5,1')->name('book');
});
