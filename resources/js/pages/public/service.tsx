import AnimatedContent from '@/components/reactbits/AnimatedContent';
import BookingForm from '@/components/site/booking-form';
import Markdown from '@/components/site/markdown';
import PageHero from '@/components/site/page-hero';
import ServiceIcon from '@/components/site/service-icon';
import SiteLayout, { useSite } from '@/layouts/site-layout';
import type { ClinicItem, ServiceCard } from '@/types/site';
import { Link } from '@inertiajs/react';
import { ArrowUpRight, Check } from 'lucide-react';

interface Props {
    service: ServiceCard & { body: string | null };
    services: ServiceCard[];
    clinics: ClinicItem[];
    [key: string]: unknown;
}

function Content({ service, services, clinics }: Props) {
    const { t, base } = useSite();
    const others = services.filter((s) => s.id !== service.id);
    return (
        <>
            <PageHero eyebrow={t('services_eyebrow')} title={service.title} lead={service.excerpt}>
                <div className="mt-10 flex flex-wrap gap-3">
                    <a
                        href="#book"
                        className="bg-copper text-ivory hover:bg-copper-light inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold"
                    >
                        {t('book_now')} <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                    </a>
                </div>
            </PageHero>

            <section className="bg-ivory py-24">
                <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-12">
                    <article className="lg:col-span-8">
                        {service.image && <img src={service.image} alt={service.title} className="mb-12 w-full rounded-[1.75rem] object-cover" />}
                        <Markdown source={service.body} className="text-lg" />
                    </article>
                    <aside className="lg:col-span-4">
                        <div className="border-navy/10 rounded-[1.75rem] border bg-white p-8 lg:sticky lg:top-28">
                            <span className="bg-cream grid size-14 place-items-center rounded-2xl">
                                <ServiceIcon name={service.icon} className="text-copper size-7" />
                            </span>
                            {service.highlights && service.highlights.length > 0 && (
                                <>
                                    <h3 className="text-copper mt-8 text-[11px] font-semibold tracking-[0.3em] uppercase">{t('key_benefits')}</h3>
                                    <ul className="mt-4 space-y-3">
                                        {service.highlights.map((h) => (
                                            <li key={h} className="text-navy/80 flex gap-3">
                                                <Check className="text-copper mt-0.5 size-4 shrink-0" /> {h}
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            )}
                            <a href="#book" className="bg-navy text-ivory hover:bg-steel mt-8 block rounded-full py-3.5 text-center font-semibold">
                                {t('book')}
                            </a>
                        </div>
                    </aside>
                </div>
            </section>

            {others.length > 0 && (
                <section className="bg-cream/40 py-24">
                    <div className="mx-auto max-w-6xl px-6">
                        <h2 className="text-copper text-[11px] font-semibold tracking-[0.3em] uppercase">{t('other_specialties')}</h2>
                        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {others.map((s, i) => (
                                <AnimatedContent key={s.id} distance={40} delay={i * 0.06}>
                                    <Link
                                        href={`${base}/services/${s.slug}`}
                                        className="group border-navy/10 hover:border-copper/50 flex h-full flex-col rounded-[1.5rem] border bg-white p-6 transition"
                                    >
                                        <ServiceIcon name={s.icon} className="text-copper size-6" />
                                        <span className="font-display text-navy group-hover:text-copper mt-6 text-xl">{s.title}</span>
                                    </Link>
                                </AnimatedContent>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <section id="book" className="grain bg-navy-950 text-ivory relative py-24">
                <div className="mx-auto max-w-4xl px-6">
                    <h2 className="font-display mb-10 text-4xl font-light md:text-5xl">{t('booking_title')}</h2>
                    <BookingForm clinics={clinics} services={services} defaultService={service.id} />
                </div>
            </section>
        </>
    );
}

export default function ServicePage(props: Props) {
    return (
        <SiteLayout>
            <Content {...props} />
        </SiteLayout>
    );
}
