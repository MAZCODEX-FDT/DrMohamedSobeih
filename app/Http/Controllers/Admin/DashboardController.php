<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\Post;
use App\Models\Service;
use App\Models\Testimonial;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __invoke()
    {
        $days = collect(range(13, 0))->map(fn ($d) => now()->subDays($d)->toDateString());
        $perDay = Appointment::where('created_at', '>=', now()->subDays(13)->startOfDay())
            ->get(['created_at'])->groupBy(fn ($a) => $a->created_at->toDateString())->map->count();

        return Inertia::render('admin/dashboard', [
            'stats' => [
                'new' => Appointment::where('status', 'new')->count(),
                'month' => Appointment::where('created_at', '>=', now()->startOfMonth())->count(),
                'confirmed' => Appointment::where('status', 'confirmed')->count(),
                'services' => Service::count(),
                'posts' => Post::where('is_published', true)->count(),
                'testimonials' => Testimonial::count(),
            ],
            'trend' => $days->map(fn ($d) => ['date' => $d, 'total' => $perDay[$d] ?? 0])->values(),
            'recent' => Appointment::with(['clinic:id,name', 'service:id,title'])->latest()->take(8)->get(),
        ]);
    }
}
