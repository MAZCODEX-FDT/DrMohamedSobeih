import Markdown from '@/components/site/markdown';
import PageHero from '@/components/site/page-hero';
import SiteLayout, { useSite } from '@/layouts/site-layout';

interface CmsPage {
    title: string;
    intro: string | null;
    body: string | null;
    cover: string | null;
    updated_at?: string | null;
}

export default function CustomPage({ page }: { page: CmsPage }) {
    const { t } = useSite();
    return (
        <SiteLayout>
            <PageHero eyebrow={t('menu_legal')} title={page.title} lead={page.intro} />
            <section className="bg-ivory py-20 md:py-28">
                <div className="mx-auto max-w-3xl px-6">
                    {page.cover && <img src={page.cover} alt={page.title} className="mb-12 w-full rounded-[1.75rem]" />}
                    <Markdown source={page.body} className="text-lg" />
                    {page.updated_at && (
                        <p className="text-navy/45 border-navy/10 mt-16 border-t pt-6 text-sm">
                            {t('updated')}: {page.updated_at.slice(0, 10)}
                        </p>
                    )}
                </div>
            </section>
        </SiteLayout>
    );
}
