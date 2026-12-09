import AnimatedContent from '@/components/reactbits/AnimatedContent';
import PageHero from '@/components/site/page-hero';
import { CtaBand, type Props } from '@/components/site/sections';
import SiteLayout, { useSite } from '@/layouts/site-layout';
import { Link } from '@inertiajs/react';
import { ArrowUpRight, CalendarCheck, Clock, MapPin, Phone } from 'lucide-react';

function ClinicRow({ c, i }: { c: Props['clinics'][number]; i: number }) {
    const { t, base, locale } = useSite();
    const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(`${c.address}, Giza, Egypt`)}&hl=${locale}&z=15&output=embed`;
    return (
        <AnimatedContent distance={60}>
            <article className="border-navy/10 grid overflow-hidden rounded-[2rem] border bg-white lg:grid-cols-2">
                <div className="flex flex-col p-8 md:p-12">
                    <span className="font-display text-copper text-sm font-bold">{String(i + 1).padStart(2, '0')}</span>
                    <h2 className="font-display text-navy mt-6 text-4xl md:text-5xl">{c.name}</h2>
                    <ul className="text-navy/75 mt-8 space-y-4 text-lg">
                        <li className="flex gap-4">
                            <MapPin className="text-copper mt-1.5 size-5 shrink-0" /> {c.address}
                        </li>
                        {c.hours && (
                            <li className="flex gap-4">
                                <Clock className="text-copper mt-1.5 size-5 shrink-0" />
                                <span>
                                    <span className="text-navy/45 block text-xs font-bold tracking-[0.2em] uppercase">{t('hours')}</span>
                                    {c.hours}
                                </span>
                            </li>
                        )}
                        {c.phone && (
                            <li className="flex gap-4">
                                <Phone className="text-copper mt-1.5 size-5 shrink-0" />
                                <a href={`tel:${c.phone}`} dir="ltr" className="hover:text-copper font-bold">
                                    {c.phone}
                                </a>
                            </li>
                        )}
                    </ul>
                    <div className="mt-auto flex flex-wrap gap-3 pt-10">
                        <Link
                            href={`${base}/book?clinic=${c.id}`}
                            className="bg-copper text-ivory hover:bg-copper-light inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition"
                        >
                            <CalendarCheck className="size-4" /> {t('book_here')}
                        </Link>
                        {c.map_url && (
                            <a
                                href={c.map_url}
                                target="_blank"
                                rel="noopener"
                                className="border-navy/15 text-navy hover:border-copper inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-bold transition"
                            >
                                {t('directions')} <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                            </a>
                        )}
                    </div>
                </div>
                <div className="bg-cream/40 relative min-h-[320px]">
                    <iframe
                        title={c.name}
                        src={mapSrc}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="absolute inset-0 h-full w-full border-0 contrast-[1.05] grayscale-[35%]"
                    />
                </div>
            </article>
        </AnimatedContent>
    );
}

export default function ClinicsPage({ clinics }: Pick<Props, 'clinics'>) {
    const { t } = useSite();
    return (
        <SiteLayout>
            <PageHero eyebrow={t('clinics_eyebrow')} title={t('clinics_title')} lead={t('clinics_lead')} />
            <section className="bg-ivory py-20 md:py-28">
                <div className="mx-auto max-w-7xl space-y-8 px-6">
                    {clinics.map((c, i) => (
                        <ClinicRow key={c.id} c={c} i={i} />
                    ))}
                </div>
            </section>
            <CtaBand />
        </SiteLayout>
    );
}
