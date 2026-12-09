<?php

namespace App\Http\Middleware;

use App\Models\Appointment;
use App\Models\Page;
use App\Models\Testimonial;
use App\Support\Site;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $isSite = str_starts_with((string) $request->route()?->getName(), 'site.');

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'locale' => fn () => app()->getLocale(),
            'auth' => [
                'user' => $request->user(),
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
            ],
            'site' => $isSite ? fn () => Site::settings() : null,
            'footerPages' => $isSite ? fn () => Page::published()->where('show_in_footer', true)->get()->map(fn ($p) => ['slug' => $p->slug, 'title' => $p->tr('title')]) : null,
            'pendingReviews' => fn () => $request->user() && ! $isSite ? Testimonial::where('submitted_online', true)->where('is_published', false)->count() : 0,
            'newBookings' => fn () => $request->user() && ! $isSite ? Appointment::where('status', 'new')->count() : 0,
        ];
    }
}
