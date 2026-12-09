import Markdown from '@/components/site/markdown';
import PageHero from '@/components/site/page-hero';
import { PostGrid } from '@/components/site/sections';
import SiteLayout, { useSite } from '@/layouts/site-layout';
import type { PostCard } from '@/types/site';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { useRef } from 'react';

interface Props {
    post: PostCard & { body: string | null };
    related: PostCard[];
    [key: string]: unknown;
}

function Content({ post, related }: Props) {
    const { t } = useSite();
    const ref = useRef<HTMLDivElement>(null);
    useGSAP(
        () => {
            gsap.fromTo(
                '.read-progress',
                { scaleX: 0 },
                { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.article-body', start: 'top 20%', end: 'bottom 80%', scrub: true } },
            );
        },
        { scope: ref },
    );
    return (
        <div ref={ref}>
            <div className="read-progress bg-copper fixed inset-x-0 top-0 z-[55] h-0.5 origin-left rtl:origin-right" />
            <PageHero eyebrow={post.category || t('journal_eyebrow')} title={post.title} lead={post.excerpt}>
                {post.date && <time className="text-ivory/50 mt-8 block text-sm">{post.date}</time>}
            </PageHero>
            <section className="bg-ivory py-20">
                <div className="mx-auto max-w-3xl px-6">
                    {post.cover && <img src={post.cover} alt={post.title} className="mb-12 w-full rounded-[1.75rem]" />}
                    <Markdown source={post.body} className="article-body text-lg" />
                </div>
            </section>
            {related.length > 0 && (
                <section className="bg-cream/40 py-24">
                    <div className="mx-auto max-w-7xl px-6">
                        <h2 className="text-copper mb-10 text-[11px] font-semibold tracking-[0.3em] uppercase">{t('related')}</h2>
                        <PostGrid posts={related} />
                    </div>
                </section>
            )}
        </div>
    );
}

export default function PostPage(props: Props) {
    return (
        <SiteLayout>
            <Content {...props} />
        </SiteLayout>
    );
}
