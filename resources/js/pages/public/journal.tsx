import PageHero from '@/components/site/page-hero';
import SiteLayout, { useSite } from '@/layouts/site-layout';
import { PostGrid } from '@/pages/public/home';
import type { PostCard } from '@/types/site';
import { Link } from '@inertiajs/react';

interface Paginated {
    data: PostCard[];
    prev_page_url: string | null;
    next_page_url: string | null;
}

function Content({ posts }: { posts: Paginated }) {
    const { t } = useSite();
    return (
        <>
            <PageHero eyebrow={t('journal_eyebrow')} title={t('journal_title')} />
            <section className="bg-ivory min-h-[40vh] py-24">
                <div className="mx-auto max-w-7xl px-6">
                    {posts.data.length ? <PostGrid posts={posts.data} /> : <p className="text-navy/60 text-center">{t('no_posts')}</p>}
                    <div className="mt-16 flex justify-center gap-3">
                        {posts.prev_page_url && (
                            <Link href={posts.prev_page_url} className="border-navy/15 text-navy rounded-full border px-6 py-3 text-sm font-semibold">
                                {t('prev')}
                            </Link>
                        )}
                        {posts.next_page_url && (
                            <Link href={posts.next_page_url} className="border-navy/15 text-navy rounded-full border px-6 py-3 text-sm font-semibold">
                                {t('next')}
                            </Link>
                        )}
                    </div>
                </div>
            </section>
        </>
    );
}

export default function Journal({ posts }: { posts: Paginated }) {
    return (
        <SiteLayout>
            <Content posts={posts} />
        </SiteLayout>
    );
}
