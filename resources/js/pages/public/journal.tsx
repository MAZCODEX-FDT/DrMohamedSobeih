import PageHero from '@/components/site/page-hero';
import { PostGrid } from '@/components/site/sections';
import SiteLayout, { useSite } from '@/layouts/site-layout';
import { cn } from '@/lib/utils';
import type { PostCard } from '@/types/site';
import { useMemo, useState } from 'react';

function Content({ posts }: { posts: PostCard[] }) {
    const { t } = useSite();
    const cats = useMemo(() => Array.from(new Set(posts.map((p) => p.category).filter(Boolean))) as string[], [posts]);
    const [cat, setCat] = useState<string | null>(null);
    const shown = cat ? posts.filter((p) => p.category === cat) : posts;
    return (
        <>
            <PageHero eyebrow={t('journal_eyebrow')} title={t('journal_title')} lead={t('journal_lead')} />
            <section className="bg-ivory min-h-[40vh] py-20 md:py-28">
                <div className="mx-auto max-w-7xl px-6">
                    {cats.length > 1 && (
                        <div className="mb-12 flex flex-wrap gap-2">
                            {[null, ...cats].map((c) => (
                                <button
                                    key={c ?? 'all'}
                                    onClick={() => setCat(c)}
                                    className={cn(
                                        'rounded-full border px-5 py-2.5 text-sm font-bold transition',
                                        cat === c ? 'border-navy bg-navy text-ivory' : 'border-navy/15 text-navy hover:border-copper',
                                    )}
                                >
                                    {c ?? t('all')}
                                </button>
                            ))}
                        </div>
                    )}
                    {shown.length ? <PostGrid key={cat ?? 'all'} posts={shown} /> : <p className="text-navy/60 text-center">{t('no_posts')}</p>}
                </div>
            </section>
        </>
    );
}

export default function Journal({ posts }: { posts: PostCard[] }) {
    return (
        <SiteLayout>
            <Content posts={posts} />
        </SiteLayout>
    );
}
