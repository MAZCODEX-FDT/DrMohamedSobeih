import {
    About,
    Clinics,
    CredentialsMarquee,
    CtaBand,
    Faq,
    Gallery,
    Hero,
    Journal,
    Pillars,
    Services,
    Stats,
    Testimonials,
    type Props,
} from '@/components/site/sections';
import ToolsStrip from '@/components/site/tools-strip';
import SiteLayout from '@/layouts/site-layout';

/** Home is an overview: each section is a teaser that links to its full page. */
export default function Home({ services, clinics, testimonials, faqs, gallery, posts }: Props) {
    return (
        <SiteLayout isHome>
            <Hero />
            <CredentialsMarquee />
            <About compact />
            <Stats />
            <Services services={services} />
            <Pillars />
            <ToolsStrip />
            <Testimonials items={testimonials} more />
            <Gallery items={gallery} more />
            <Clinics clinics={clinics} more />
            <Faq faqs={faqs} more />
            <Journal posts={posts} />
            <CtaBand />
        </SiteLayout>
    );
}
