import AnimatedContent from '@/components/reactbits/AnimatedContent';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import PageHero from '@/components/site/page-hero';
import { CtaBand, Faq, Journey, MoreLink, type Props } from '@/components/site/sections';
import ServiceIcon from '@/components/site/service-icon';
import SiteLayout, { useSite } from '@/layouts/site-layout';
import { Link } from '@inertiajs/react';
import { ArrowUpRight, Check } from 'lucide-react';

function Grid({ services }: Pick<Props, 'services'>) {
    const { t, base } = useSite();
    return (
        <section className="bg-ivory py-24 md:py-32">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid gap-6 lg:grid-cols-2">
                    {services.map((s, i) => (
                        <AnimatedContent key={s.id} distance={60} delay={(i % 2) * 0.1} className={i === 0 ? 'lg:col-span-2' : ''}>
                            <Link href={`${base}/services/${s.slug}`} className="group block h-full">
                                <SpotlightCard
                                    theme="light"
                                    spotlightColor="rgba(184, 115, 51, 0.2)"
                                    className="!border-navy/10 !h-full !overflow-hidden !rounded-[2rem] !bg-white !p-0"
                                >
                                    {s.image && (
                                        <div className={i === 0 ? 'aspect-[21/8] overflow-hidden' : 'aspect-[16/9] overflow-hidden'}>
                                            <img
                                                src={s.image}
                                                alt={s.title}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-105"
                                            />
                                        </div>
                                    )}
                                    <div
                                        className={
                                            i === 0
                                                ? 'grid h-full gap-10 p-8 md:p-12 lg:grid-cols-2 lg:items-end'
                                                : 'flex h-full flex-col p-8 md:p-10'
                                        }
                                    >
                                        <div className="flex h-full flex-col">
                                            <div className="flex items-start justify-between">
                                                <span className="bg-navy text-cream grid size-16 place-items-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6">
                                                    <ServiceIcon name={s.icon} className="size-8" />
                                                </span>
                                                <span className="font-display text-navy/10 text-6xl font-bold">{String(i + 1).padStart(2, '0')}</span>
                                            </div>
                                            <h2 className="font-display text-navy mt-12 text-3xl leading-tight md:text-4xl">{s.title}</h2>
                                            <p className="text-navy/65 mt-4 text-lg leading-relaxed">{s.excerpt}</p>
                                            <span className="text-copper mt-auto inline-flex items-center gap-2 pt-8 text-sm font-bold">
                                                {t('learn_more')}
                                                <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45 rtl:-scale-x-100" />
                                            </span>
                                        </div>
                                        {s.highlights && s.highlights.length > 0 && (
                                            <ul
                                                className={
                                                    i === 0 ? 'bg-cream/50 space-y-3 rounded-3xl p-8' : 'border-navy/10 mt-8 space-y-3 border-t pt-6'
                                                }
                                            >
                                                {s.highlights.slice(0, i === 0 ? 6 : 3).map((h) => (
                                                    <li key={h} className="text-navy/80 flex items-start gap-3 font-medium">
                                                        <Check className="text-copper mt-1 size-4 shrink-0" /> {h}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                </SpotlightCard>
                            </Link>
                        </AnimatedContent>
                    ))}
                </div>

                <div className="bg-navy text-ivory grain relative mt-10 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-[2rem] p-10 md:flex-row md:items-center md:p-14">
                    <div className="max-w-2xl">
                        <h3 className="font-display text-3xl md:text-4xl">{t('services_compare')}</h3>
                        <p className="text-ivory/65 mt-3 text-lg">{t('services_compare_text')}</p>
                    </div>
                    <MoreLink href={`${base}/book`} label={t('book_now')} light />
                </div>
            </div>
        </section>
    );
}

export default function ServicesPage({ services, faqs }: Pick<Props, 'services' | 'faqs'>) {
    const { t } = useSite();
    return (
        <SiteLayout>
            <PageHero eyebrow={t('services_eyebrow')} title={t('services_title')} lead={t('services_lead')}>
                <p className="text-copper mt-8 text-sm font-bold">
                    {services.length} {t('procedures')}
                </p>
            </PageHero>
            <Grid services={services} />
            <Journey />
            <Faq faqs={faqs} more />
            <CtaBand />
        </SiteLayout>
    );
}
