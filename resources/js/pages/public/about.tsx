import PageHero from '@/components/site/page-hero';
import { About, CtaBand, Gallery, Journey, Pillars, Stats, Testimonials, type Props } from '@/components/site/sections';
import SiteLayout, { useSite } from '@/layouts/site-layout';

function Hero() {
    const { site, t } = useSite();
    return (
        <PageHero eyebrow={t('about_eyebrow')} title={site.doctor.name} lead={t('about_lead')}>
            <div className="mt-10 flex flex-wrap gap-2">
                {site.doctor.credentials.slice(0, 5).map((c) => (
                    <span key={c} className="border-ivory/15 text-cream/85 rounded-full border px-4 py-1.5 text-xs font-semibold">
                        {c}
                    </span>
                ))}
            </div>
        </PageHero>
    );
}

export default function AboutPage({ gallery, testimonials }: Pick<Props, 'gallery' | 'testimonials'>) {
    return (
        <SiteLayout>
            <Hero />
            <About />
            <Stats />
            <Journey />
            <Pillars />
            <Testimonials items={testimonials} more />
            <Gallery items={gallery} more />
            <CtaBand />
        </SiteLayout>
    );
}
