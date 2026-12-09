import { FlashToast } from '@/components/admin/fields';
import AppLayout from '@/layouts/app-layout';
import { StatusBadge, type Appointment } from '@/pages/admin/appointments/index';
import { Head, Link } from '@inertiajs/react';
import { ArrowRight, BookOpenText, CalendarCheck, CalendarClock, CheckCircle2, MessageSquareQuote, Stethoscope } from 'lucide-react';

interface Props {
    stats: Record<'new' | 'month' | 'confirmed' | 'services' | 'posts' | 'testimonials', number>;
    trend: { date: string; total: number }[];
    recent: Appointment[];
}

export default function Dashboard({ stats, trend, recent }: Props) {
    const max = Math.max(1, ...trend.map((t) => t.total));
    const cards = [
        { label: 'New bookings', value: stats.new, icon: CalendarClock, href: '/admin/appointments?status=new', accent: true },
        { label: 'Bookings this month', value: stats.month, icon: CalendarCheck, href: '/admin/appointments' },
        { label: 'Confirmed', value: stats.confirmed, icon: CheckCircle2, href: '/admin/appointments?status=confirmed' },
        { label: 'Services', value: stats.services, icon: Stethoscope, href: '/admin/services' },
        { label: 'Published articles', value: stats.posts, icon: BookOpenText, href: '/admin/posts' },
        { label: 'Testimonials', value: stats.testimonials, icon: MessageSquareQuote, href: '/admin/testimonials' },
    ];

    return (
        <AppLayout breadcrumbs={[{ title: 'Dashboard', href: '/admin' }]}>
            <Head title="Dashboard" />
            <div className="space-y-6 p-4 md:p-6">
                <div className="relative overflow-hidden rounded-2xl bg-[#001F5B] p-8 text-white">
                    <div className="absolute -top-20 -right-10 size-72 rounded-full bg-[#B87333]/30 blur-3xl" />
                    <p className="text-xs tracking-[0.3em] text-[#F5DEB3]/80 uppercase">Welcome back</p>
                    <h1 className="mt-2 text-3xl font-semibold">Clinic overview</h1>
                    <p className="mt-2 max-w-xl text-sm text-white/70">
                        Manage bookings and every piece of content on the bilingual website from here.
                    </p>
                    {stats.new > 0 && (
                        <Link
                            href="/admin/appointments?status=new"
                            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#B87333] px-5 py-2.5 text-sm font-semibold hover:bg-[#8B4513]"
                        >
                            Review {stats.new} new booking{stats.new > 1 ? 's' : ''} <ArrowRight className="size-4" />
                        </Link>
                    )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {cards.map((c) => (
                        <Link
                            key={c.label}
                            href={c.href}
                            className="group bg-card flex items-center justify-between rounded-xl border p-5 transition hover:border-[#B87333]/50 hover:shadow-sm"
                        >
                            <div>
                                <p className="text-muted-foreground text-sm">{c.label}</p>
                                <p className={`mt-1 text-3xl font-semibold ${c.accent ? 'text-[#B87333]' : ''}`}>{c.value}</p>
                            </div>
                            <span className="grid size-11 place-items-center rounded-lg bg-[#F5DEB3]/40 text-[#001F5B]">
                                <c.icon className="size-5" />
                            </span>
                        </Link>
                    ))}
                </div>

                <div className="grid gap-6 xl:grid-cols-5">
                    <div className="bg-card rounded-xl border p-6 xl:col-span-2">
                        <h2 className="font-semibold">Booking requests, last 14 days</h2>
                        <div className="mt-6 flex h-48 items-end gap-1.5">
                            {trend.map((t) => (
                                <div key={t.date} className="group relative flex h-full flex-1 flex-col items-center justify-end">
                                    <div
                                        className="w-full rounded-t-sm bg-[#2C4A7C] transition group-hover:bg-[#B87333]"
                                        style={{ height: `${Math.max(3, (t.total / max) * 100)}%` }}
                                    />
                                    <span className="pointer-events-none absolute -top-7 rounded bg-black px-1.5 py-0.5 text-[10px] text-white opacity-0 group-hover:opacity-100">
                                        {t.total}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div className="text-muted-foreground mt-2 flex justify-between text-[10px]">
                            <span>{trend[0]?.date}</span>
                            <span>{trend[trend.length - 1]?.date}</span>
                        </div>
                    </div>
                    <div className="bg-card rounded-xl border xl:col-span-3">
                        <div className="flex items-center justify-between border-b p-5">
                            <h2 className="font-semibold">Latest bookings</h2>
                            <Link href="/admin/appointments" className="text-sm font-medium text-[#B87333] hover:underline">
                                View all
                            </Link>
                        </div>
                        <ul className="divide-y">
                            {recent.map((a) => (
                                <li key={a.id} className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm">
                                    <div>
                                        <div className="font-medium">{a.name}</div>
                                        <div className="text-muted-foreground text-xs">
                                            {a.phone} · {a.service?.title?.en ?? 'General consultation'}
                                        </div>
                                    </div>
                                    <StatusBadge status={a.status} />
                                </li>
                            ))}
                            {recent.length === 0 && (
                                <li className="text-muted-foreground px-5 py-10 text-center text-sm">
                                    No bookings yet. They will appear here as soon as patients submit the form.
                                </li>
                            )}
                        </ul>
                    </div>
                </div>
            </div>
            <FlashToast />
        </AppLayout>
    );
}
