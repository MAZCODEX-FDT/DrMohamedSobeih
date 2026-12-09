import { FlashToast, selectClass, textareaClass } from '@/components/admin/fields';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { Download, MessageCircle, Phone, Search, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';

type Tr = { en?: string; ar?: string } | null;

export interface Appointment {
    id: number;
    name: string;
    phone: string;
    email: string | null;
    preferred_date: string | null;
    preferred_period: string | null;
    message: string | null;
    status: string;
    admin_notes: string | null;
    locale: string;
    created_at: string;
    clinic_id: number | null;
    clinic: { id: number; name: Tr } | null;
    service: { id: number; title: Tr } | null;
}

export const statusStyles: Record<string, string> = {
    new: 'bg-[#B87333]/15 text-[#8B4513]',
    contacted: 'bg-sky-100 text-sky-800',
    confirmed: 'bg-emerald-100 text-emerald-800',
    completed: 'bg-slate-200 text-slate-700',
    cancelled: 'bg-red-100 text-red-700',
};

export function StatusBadge({ status }: { status: string }) {
    return <span className={cn('inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize', statusStyles[status])}>{status}</span>;
}

function waLink(phone: string) {
    const digits = phone.replace(/\D/g, '');
    const intl = digits.startsWith('0') ? `2${digits}` : digits;
    return `https://wa.me/${intl}`;
}

function EditDialog({
    appt,
    statuses,
    clinics,
    onClose,
}: {
    appt: Appointment;
    statuses: string[];
    clinics: { id: number; name: Tr }[];
    onClose: () => void;
}) {
    const { data, setData, patch, processing } = useForm({
        status: appt.status,
        admin_notes: appt.admin_notes ?? '',
        preferred_date: appt.preferred_date ?? '',
        clinic_id: appt.clinic_id ?? '',
    });
    const submit = (e: FormEvent) => {
        e.preventDefault();
        patch(`/admin/appointments/${appt.id}`, { preserveScroll: true, onSuccess: onClose });
    };
    return (
        <Dialog open onOpenChange={(o) => !o && onClose()}>
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle>
                        Booking #{appt.id}: {appt.name}
                    </DialogTitle>
                </DialogHeader>
                <div className="bg-muted/40 grid gap-2 rounded-lg p-4 text-sm">
                    <div className="flex flex-wrap gap-2">
                        <a
                            href={`tel:${appt.phone}`}
                            className="bg-background inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-medium"
                        >
                            <Phone className="size-3.5" /> {appt.phone}
                        </a>
                        <a
                            href={waLink(appt.phone)}
                            target="_blank"
                            rel="noopener"
                            className="bg-background inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-medium text-emerald-700"
                        >
                            <MessageCircle className="size-3.5" /> WhatsApp
                        </a>
                    </div>
                    {appt.email && <div>Email: {appt.email}</div>}
                    <div>Service: {appt.service?.title?.en ?? 'General consultation'}</div>
                    <div>
                        Preferred: {appt.preferred_date ?? 'any day'} {appt.preferred_period ? `(${appt.preferred_period})` : ''}
                    </div>
                    <div>Language: {appt.locale === 'ar' ? 'Arabic' : 'English'}</div>
                    {appt.message && <p className="bg-background mt-1 rounded-md p-3 whitespace-pre-wrap">{appt.message}</p>}
                </div>
                <form onSubmit={submit} className="grid gap-4">
                    <div className="grid grid-cols-2 gap-3">
                        <label className="space-y-1.5 text-sm font-medium">
                            Status
                            <select className={selectClass} value={data.status} onChange={(e) => setData('status', e.target.value)}>
                                {statuses.map((s) => (
                                    <option key={s} value={s} className="capitalize">
                                        {s}
                                    </option>
                                ))}
                            </select>
                        </label>
                        <label className="space-y-1.5 text-sm font-medium">
                            Appointment date
                            <Input type="date" value={data.preferred_date} onChange={(e) => setData('preferred_date', e.target.value)} />
                        </label>
                    </div>
                    <label className="space-y-1.5 text-sm font-medium">
                        Clinic
                        <select className={selectClass} value={data.clinic_id} onChange={(e) => setData('clinic_id', e.target.value)}>
                            <option value="">Any</option>
                            {clinics.map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.name?.en}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label className="space-y-1.5 text-sm font-medium">
                        Internal notes
                        <textarea className={textareaClass} value={data.admin_notes} onChange={(e) => setData('admin_notes', e.target.value)} />
                    </label>
                    <Button disabled={processing} className="bg-[#001F5B] hover:bg-[#2C4A7C]">
                        Save changes
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}

interface Props {
    appointments: { data: Appointment[]; links: { url: string | null; label: string; active: boolean }[]; total: number };
    filters: { status?: string; clinic?: string; q?: string };
    statuses: string[];
    counts: Record<string, number>;
    clinics: { id: number; name: Tr }[];
}

export default function Appointments({ appointments, filters, statuses, counts, clinics }: Props) {
    const [q, setQ] = useState(filters.q ?? '');
    const [editing, setEditing] = useState<Appointment | null>(null);
    const apply = (next: Record<string, string | undefined>) =>
        router.get('/admin/appointments', { ...filters, ...next }, { preserveState: true, replace: true });
    const exportUrl = `/admin/appointments/export?${new URLSearchParams(Object.entries(filters).filter(([, v]) => v) as [string, string][]).toString()}`;
    const total = Object.values(counts).reduce((a, b) => a + Number(b), 0);

    return (
        <AppLayout breadcrumbs={[{ title: 'Bookings', href: '/admin/appointments' }]}>
            <Head title="Bookings" />
            <div className="space-y-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">Bookings</h1>
                        <p className="text-muted-foreground text-sm">
                            Requests from the website booking form. Call or WhatsApp the patient, then update the status.
                        </p>
                    </div>
                    <Button asChild variant="outline">
                        <a href={exportUrl}>
                            <Download className="size-4" /> Export CSV
                        </a>
                    </Button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <button
                        onClick={() => apply({ status: undefined })}
                        className={cn('rounded-full border px-3.5 py-1.5 text-sm', !filters.status && 'border-[#001F5B] bg-[#001F5B] text-white')}
                    >
                        All <span className="opacity-60">{total}</span>
                    </button>
                    {statuses.map((s) => (
                        <button
                            key={s}
                            onClick={() => apply({ status: s })}
                            className={cn(
                                'rounded-full border px-3.5 py-1.5 text-sm capitalize',
                                filters.status === s && 'border-[#001F5B] bg-[#001F5B] text-white',
                            )}
                        >
                            {s} <span className="opacity-60">{counts[s] ?? 0}</span>
                        </button>
                    ))}
                    <div className="ms-auto flex gap-2">
                        <select
                            className={cn(selectClass, 'w-44')}
                            value={filters.clinic ?? ''}
                            onChange={(e) => apply({ clinic: e.target.value || undefined })}
                        >
                            <option value="">All clinics</option>
                            {clinics.map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.name?.en}
                                </option>
                            ))}
                        </select>
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                apply({ q: q || undefined });
                            }}
                            className="relative"
                        >
                            <Search className="text-muted-foreground absolute top-2.5 left-2.5 size-4" />
                            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, phone, email" className="w-56 pl-8" />
                        </form>
                    </div>
                </div>

                <div className="bg-card overflow-x-auto rounded-xl border">
                    <table className="w-full text-sm">
                        <thead className="bg-muted/40 text-muted-foreground border-b text-left text-xs tracking-wide uppercase">
                            <tr>
                                <th className="px-4 py-3 font-medium">Patient</th>
                                <th className="px-4 py-3 font-medium">Service</th>
                                <th className="px-4 py-3 font-medium">Clinic</th>
                                <th className="px-4 py-3 font-medium">Preferred</th>
                                <th className="px-4 py-3 font-medium">Status</th>
                                <th className="px-4 py-3 font-medium">Received</th>
                                <th className="px-4 py-3" />
                            </tr>
                        </thead>
                        <tbody>
                            {appointments.data.map((a) => (
                                <tr key={a.id} className="hover:bg-muted/30 cursor-pointer border-b last:border-0" onClick={() => setEditing(a)}>
                                    <td className="px-4 py-3">
                                        <div className="font-medium">{a.name}</div>
                                        <div className="text-muted-foreground text-xs">{a.phone}</div>
                                    </td>
                                    <td className="px-4 py-3">{a.service?.title?.en ?? 'General consultation'}</td>
                                    <td className="px-4 py-3">{a.clinic?.name?.en ?? 'Any'}</td>
                                    <td className="px-4 py-3 whitespace-nowrap">
                                        {a.preferred_date ?? 'Any day'}
                                        {a.preferred_period && <span className="text-muted-foreground"> · {a.preferred_period}</span>}
                                    </td>
                                    <td className="px-4 py-3">
                                        <StatusBadge status={a.status} />
                                    </td>
                                    <td className="text-muted-foreground px-4 py-3 whitespace-nowrap">{new Date(a.created_at).toLocaleString()}</td>
                                    <td className="px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-red-600"
                                            onClick={() =>
                                                window.confirm('Delete this booking?') &&
                                                router.delete(`/admin/appointments/${a.id}`, { preserveScroll: true })
                                            }
                                        >
                                            <Trash2 className="size-4" />
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                            {appointments.data.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="text-muted-foreground px-4 py-16 text-center">
                                        No bookings match these filters.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                {appointments.links.length > 3 && (
                    <div className="flex flex-wrap gap-1">
                        {appointments.links.map((l, i) => (
                            <Link
                                key={i}
                                href={l.url ?? '#'}
                                preserveScroll
                                className={`rounded-md px-3 py-1.5 text-sm ${l.active ? 'bg-[#001F5B] text-white' : 'hover:bg-muted'} ${!l.url ? 'pointer-events-none opacity-40' : ''}`}
                                dangerouslySetInnerHTML={{ __html: l.label }}
                            />
                        ))}
                    </div>
                )}
            </div>
            {editing && <EditDialog appt={editing} statuses={statuses} clinics={clinics} onClose={() => setEditing(null)} />}
            <FlashToast />
        </AppLayout>
    );
}
