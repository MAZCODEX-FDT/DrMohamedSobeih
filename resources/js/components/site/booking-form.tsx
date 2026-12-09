import { useSite, WhatsAppIcon } from '@/layouts/site-layout';
import { cn } from '@/lib/utils';
import type { ClinicItem, ServiceCard } from '@/types/site';
import { useForm } from '@inertiajs/react';
import { CheckCircle2, LoaderCircle } from 'lucide-react';
import { useState, type FormEvent, type ReactNode } from 'react';

function Field({ label, error, children, className }: { label: string; error?: string; children: ReactNode; className?: string }) {
    return (
        <label className={cn('group block', className)}>
            <span className="text-cream/70 mb-2 block text-[11px] font-semibold tracking-[0.18em] uppercase">{label}</span>
            {children}
            {error && <span className="mt-1.5 block text-xs text-red-300">{error}</span>}
        </label>
    );
}

const input =
    'w-full rounded-2xl border border-ivory/15 bg-ivory/[0.04] px-4 py-3.5 text-ivory placeholder:text-ivory/30 outline-none transition focus:border-copper focus:bg-ivory/[0.07] focus:ring-4 focus:ring-copper/15 [color-scheme:dark]';

export default function BookingForm({
    clinics,
    services,
    defaultService,
    defaultClinic,
}: {
    clinics: ClinicItem[];
    services: ServiceCard[];
    defaultService?: number;
    defaultClinic?: number;
}) {
    const { t, base, site } = useSite();
    const [sent, setSent] = useState(false);
    const today = new Date().toISOString().slice(0, 10);
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        phone: '',
        email: '',
        clinic_id: (defaultClinic ?? '') as string | number,
        service_id: (defaultService ?? '') as string | number,
        preferred_date: '',
        preferred_period: '',
        message: '',
        website: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(`${base}/appointments`, {
            preserveScroll: true,
            onSuccess: () => {
                setSent(true);
                reset();
            },
        });
    };

    if (sent) {
        return (
            <div className="border-copper/30 bg-ivory/[0.03] flex min-h-[420px] flex-col items-center justify-center rounded-[2rem] border p-10 text-center">
                <CheckCircle2 className="text-copper size-14" strokeWidth={1.2} />
                <h3 className="font-display text-ivory mt-6 text-3xl">{t('booked_title')}</h3>
                <p className="text-ivory/65 mt-3 max-w-sm">{t('booked_text')}</p>
            </div>
        );
    }

    return (
        <form onSubmit={submit} className="border-ivory/10 bg-ivory/[0.03] grid gap-5 rounded-[2rem] border p-6 backdrop-blur md:grid-cols-2 md:p-9">
            <input
                type="text"
                name="website"
                value={data.website}
                onChange={(e) => setData('website', e.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
            />
            <Field label={t('f_name')} error={errors.name}>
                <input className={input} value={data.name} onChange={(e) => setData('name', e.target.value)} required autoComplete="name" />
            </Field>
            <Field label={t('f_phone')} error={errors.phone}>
                <input
                    className={input}
                    dir="ltr"
                    type="tel"
                    value={data.phone}
                    onChange={(e) => setData('phone', e.target.value)}
                    required
                    autoComplete="tel"
                    placeholder="01x xxxx xxxx"
                />
            </Field>
            <Field label={t('f_clinic')} error={errors.clinic_id}>
                <select className={input} value={data.clinic_id} onChange={(e) => setData('clinic_id', e.target.value)}>
                    <option value="">{t('any')}</option>
                    {clinics.map((c) => (
                        <option key={c.id} value={c.id} className="text-navy">
                            {c.name}
                        </option>
                    ))}
                </select>
            </Field>
            <Field label={t('f_service')} error={errors.service_id}>
                <select className={input} value={data.service_id} onChange={(e) => setData('service_id', e.target.value)}>
                    <option value="">{t('f_general')}</option>
                    {services.map((s) => (
                        <option key={s.id} value={s.id} className="text-navy">
                            {s.title}
                        </option>
                    ))}
                </select>
            </Field>
            <Field label={t('f_date')} error={errors.preferred_date}>
                <input
                    className={input}
                    type="date"
                    min={today}
                    value={data.preferred_date}
                    onChange={(e) => setData('preferred_date', e.target.value)}
                />
            </Field>
            <Field label={t('f_period')} error={errors.preferred_period}>
                <div className="grid grid-cols-2 gap-2">
                    {(['morning', 'evening'] as const).map((p) => (
                        <button
                            type="button"
                            key={p}
                            onClick={() => setData('preferred_period', data.preferred_period === p ? '' : p)}
                            className={cn(
                                'rounded-2xl border px-4 py-3.5 text-sm font-medium transition',
                                data.preferred_period === p
                                    ? 'border-copper bg-copper text-ivory'
                                    : 'border-ivory/15 text-ivory/70 hover:border-ivory/40',
                            )}
                        >
                            {t(p)}
                        </button>
                    ))}
                </div>
            </Field>
            <Field label={t('f_email')} error={errors.email} className="md:col-span-2">
                <input
                    className={input}
                    dir="ltr"
                    type="email"
                    value={data.email}
                    onChange={(e) => setData('email', e.target.value)}
                    autoComplete="email"
                />
            </Field>
            <Field label={t('f_message')} error={errors.message} className="md:col-span-2">
                <textarea
                    className={cn(input, 'min-h-28 resize-none')}
                    value={data.message}
                    onChange={(e) => setData('message', e.target.value)}
                    data-lenis-prevent
                />
            </Field>
            <div className="flex flex-col items-stretch gap-4 md:col-span-2 md:flex-row md:items-center md:justify-between">
                <button
                    disabled={processing}
                    className="group bg-copper text-ivory hover:bg-copper-light relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-8 py-4 font-semibold transition disabled:opacity-60"
                >
                    {processing && <LoaderCircle className="size-4 animate-spin" />}
                    {processing ? t('sending') : t('submit')}
                </button>
                <a
                    href={`https://wa.me/${site.contact.whatsapp}`}
                    target="_blank"
                    rel="noopener"
                    className="text-cream/75 hover:text-cream inline-flex items-center justify-center gap-2 text-sm"
                >
                    {t('or_whatsapp')} <WhatsAppIcon className="size-4" />{' '}
                    <span className="decoration-copper underline underline-offset-4">{t('chat_whatsapp')}</span>
                </a>
            </div>
        </form>
    );
}
