<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\Clinic;
use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class AppointmentController extends Controller
{
    private function filtered(Request $request)
    {
        return Appointment::with(['clinic:id,name', 'service:id,title'])
            ->when($request->input('status'), fn ($q, $s) => $q->where('status', $s))
            ->when($request->input('clinic'), fn ($q, $c) => $q->where('clinic_id', $c))
            ->when($request->input('q'), fn ($q, $s) => $q->where(fn ($w) => $w->where('name', 'like', "%$s%")->orWhere('phone', 'like', "%$s%")->orWhere('email', 'like', "%$s%")))
            ->latest();
    }

    public function index(Request $request)
    {
        return Inertia::render('admin/appointments/index', [
            'appointments' => $this->filtered($request)->paginate(25)->withQueryString(),
            'filters' => $request->only('status', 'clinic', 'q'),
            'statuses' => Appointment::STATUSES,
            'counts' => Appointment::selectRaw('status, count(*) as total')->groupBy('status')->pluck('total', 'status'),
            'clinics' => Clinic::orderBy('sort')->get(['id', 'name']),
            'services' => Service::orderBy('sort')->get(['id', 'title']),
        ]);
    }

    public function update(Request $request, Appointment $appointment)
    {
        $appointment->update($request->validate([
            'status' => ['required', Rule::in(Appointment::STATUSES)],
            'admin_notes' => ['nullable', 'string', 'max:5000'],
            'preferred_date' => ['nullable', 'date'],
            'clinic_id' => ['nullable', 'exists:clinics,id'],
        ]));

        return back()->with('success', 'Booking updated.');
    }

    public function destroy(Appointment $appointment)
    {
        $appointment->delete();

        return back()->with('success', 'Booking deleted.');
    }

    public function export(Request $request)
    {
        $rows = $this->filtered($request)->get();

        return response()->streamDownload(function () use ($rows) {
            $out = fopen('php://output', 'w');
            fwrite($out, "\xEF\xBB\xBF"); // UTF-8 BOM so Excel shows Arabic correctly
            fputcsv($out, ['ID', 'Created', 'Name', 'Phone', 'Email', 'Clinic', 'Service', 'Preferred date', 'Period', 'Status', 'Message', 'Notes']);
            foreach ($rows as $a) {
                fputcsv($out, [$a->id, $a->created_at, $a->name, $a->phone, $a->email, $a->clinic?->tr('name', 'en'), $a->service?->tr('title', 'en'), $a->preferred_date?->toDateString(), $a->preferred_period, $a->status, $a->message, $a->admin_notes]);
            }
            fclose($out);
        }, 'bookings-'.now()->format('Y-m-d').'.csv', ['Content-Type' => 'text/csv; charset=UTF-8']);
    }
}
