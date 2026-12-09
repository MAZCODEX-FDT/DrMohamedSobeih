import BookingForm from '@/components/site/booking-form';
import SectionHeading from '@/components/site/section-heading';
import { type Props } from '@/components/site/sections';
import SiteLayout, { useSite, WhatsAppIcon } from '@/layouts/site-layout';
import { MapPin, Phone } from 'lucide-react';
import { useMemo } from 'react';

function param(name: string) {
    if (typeof window === 'undefined') return undefined;
    const v = Number(new URLSearchParams(window.location.search).get(name));
    return Number.isFinite(v) && v > 0 ? v : undefined;
}

export default function BookPage({ clinics, services }: Pick<Props, 'clinics' | 'services'>) {
    const { site, t } = useSite();
    const defaults = useMemo(() => ({ clinic: param('clinic'), service: param('service') }), []);
    const steps = [t('step_1'), t('step_2'), t('step_3')];

    return (
        <SiteLayout>
            <section className="grain bg-navy-950 text-ivory relative overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32">
                <div className="bg-copper/20 pointer-events-none absolute end-[-10%] -top-40 size-[600px] rounded-full blur-[140px]" />
                <div className="bg-steel/40 pointer-events-none absolute start-[-10%] bottom-0 size-[500px] rounded-full blur-[140px]" />
                <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <SectionHeading eyebrow={t('booking_eyebrow')} title={t('booking_title')} lead={t('booking_lead')} light />

                        <h3 className="text-copper mt-14 text-[11px] font-bold tracking-[0.3em] uppercase">{t('next_steps')}</h3>
                        <ol className="mt-6 space-y-5">
                            {steps.map((s, i) => (
                                <li key={i} className="flex gap-5">
                                    <span className="border-copper/50 text-cream grid size-10 shrink-0 place-items-center rounded-full border font-bold">
                                        {i + 1}
                                    </span>
                                    <span className="text-ivory/75 pt-2">{s}</span>
                                </li>
                            ))}
                        </ol>

                        <div className="mt-12 grid gap-3 sm:grid-cols-2">
                            <a
                                href={`tel:${site.contact.phone}`}
                                className="border-ivory/10 hover:border-copper/50 flex items-center gap-3 rounded-2xl border p-4 transition"
                            >
                                <Phone className="text-copper size-5" />
                                <span className="font-bold" dir="ltr">
                                    {site.contact.phone}
                                </span>
                            </a>
                            <a
                                href={`https://wa.me/${site.contact.whatsapp}`}
                                target="_blank"
                                rel="noopener"
                                className="border-ivory/10 hover:border-copper/50 flex items-center gap-3 rounded-2xl border p-4 transition"
                            >
                                <WhatsAppIcon className="size-5 text-[#25D366]" />
                                <span className="font-bold">WhatsApp</span>
                            </a>
                        </div>
                        <ul className="text-ivory/55 mt-8 space-y-2 text-sm">
                            {clinics.map((c) => (
                                <li key={c.id} className="flex items-start gap-2">
                                    <MapPin className="text-copper mt-0.5 size-4 shrink-0" />
                                    <span>
                                        <b className="text-ivory/85">{c.name}</b> · {c.hours}
                                    </span>
                                </li>
                            ))}
                        </ul>
                        <p className="text-ivory/40 mt-6 text-xs">{site.contact.emergency_note}</p>
                    </div>
                    <div className="lg:col-span-7">
                        <BookingForm clinics={clinics} services={services} defaultClinic={defaults.clinic} defaultService={defaults.service} />
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
}
