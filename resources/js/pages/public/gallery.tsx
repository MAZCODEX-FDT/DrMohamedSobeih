import PageHero from '@/components/site/page-hero';
import { CtaBand, type Props } from '@/components/site/sections';
import SiteLayout, { useSite } from '@/layouts/site-layout';
import { cn } from '@/lib/utils';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { useLenis } from 'lenis/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

type Item = Props['gallery'][number];

function Lightbox({ items, index, onClose, onMove }: { items: Item[]; index: number; onClose: () => void; onMove: (d: number) => void }) {
    const { t, dir } = useSite();
    const item = items[index];
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight') onMove(dir === 'rtl' ? -1 : 1);
            if (e.key === 'ArrowLeft') onMove(dir === 'rtl' ? 1 : -1);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [onClose, onMove, dir]);

    return (
        <div className="bg-navy-950/95 fixed inset-0 z-[80] flex flex-col backdrop-blur-xl" data-lenis-prevent role="dialog" aria-modal>
            <div className="text-ivory flex items-center justify-between p-5">
                <span className="text-sm font-bold" dir="ltr">
                    {index + 1} / {items.length}
                </span>
                <button onClick={onClose} aria-label={t('close')} className="border-ivory/20 grid size-11 place-items-center rounded-full border">
                    <X className="size-5" />
                </button>
            </div>
            <div className="relative flex flex-1 items-center justify-center px-4 pb-6 md:px-20">
                <img
                    key={item.id}
                    src={item.image}
                    alt={item.title ?? ''}
                    className="max-h-[78vh] max-w-full animate-[fadeIn_.4s_ease] rounded-2xl object-contain shadow-2xl"
                />
                <button
                    onClick={() => onMove(-1)}
                    aria-label={t('prev')}
                    className="bg-ivory/10 text-ivory hover:bg-copper absolute start-3 grid size-12 place-items-center rounded-full transition md:start-6"
                >
                    <ChevronLeft className="size-5 rtl:-scale-x-100" />
                </button>
                <button
                    onClick={() => onMove(1)}
                    aria-label={t('next')}
                    className="bg-ivory/10 text-ivory hover:bg-copper absolute end-3 grid size-12 place-items-center rounded-full transition md:end-6"
                >
                    <ChevronRight className="size-5 rtl:-scale-x-100" />
                </button>
            </div>
            {item.title && <p className="text-ivory/80 pb-8 text-center font-semibold">{item.title}</p>}
        </div>
    );
}

function Grid({ gallery }: { gallery: Item[] }) {
    const { t } = useSite();
    const cats = useMemo(() => Array.from(new Set(gallery.map((g) => g.category).filter(Boolean))) as string[], [gallery]);
    const [cat, setCat] = useState<string | null>(null);
    const [open, setOpen] = useState<number | null>(null);
    const items = cat ? gallery.filter((g) => g.category === cat) : gallery;
    const ref = useRef<HTMLDivElement>(null);
    const lenis = useLenis();

    useEffect(() => {
        if (open !== null) lenis?.stop();
        else lenis?.start();
    }, [open, lenis]);

    useGSAP(() => gsap.from('.gal-tile', { y: 50, autoAlpha: 0, stagger: 0.07, duration: 0.9, ease: 'expo.out' }), {
        scope: ref,
        dependencies: [cat],
        revertOnUpdate: true,
    });

    const move = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + items.length) % items.length)), [items.length]);

    return (
        <section className="bg-ivory min-h-[50vh] py-20 md:py-28">
            <div className="mx-auto max-w-7xl px-6">
                {cats.length > 1 && (
                    <div className="mb-12 flex flex-wrap gap-2">
                        {[null, ...cats].map((c) => (
                            <button
                                key={c ?? 'all'}
                                onClick={() => setCat(c)}
                                className={cn(
                                    'rounded-full border px-5 py-2.5 text-sm font-bold capitalize transition',
                                    cat === c ? 'border-navy bg-navy text-ivory' : 'border-navy/15 text-navy hover:border-copper',
                                )}
                            >
                                {c ?? t('all')}
                            </button>
                        ))}
                    </div>
                )}
                <div ref={ref} className="columns-1 gap-5 sm:columns-2 lg:columns-3">
                    {items.map((g, i) => (
                        <button
                            key={g.id}
                            onClick={() => setOpen(i)}
                            className="gal-tile group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-[1.5rem] text-start"
                        >
                            <img
                                src={g.image}
                                alt={g.title ?? ''}
                                loading="lazy"
                                className="w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-luxe)] group-hover:scale-105"
                            />
                            <span className="from-navy-950/85 absolute inset-0 flex items-end bg-gradient-to-t via-transparent to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                                <span className="text-ivory font-bold">{g.title}</span>
                            </span>
                        </button>
                    ))}
                </div>
            </div>
            {open !== null && items[open] && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onMove={move} />}
        </section>
    );
}

export default function GalleryPage({ gallery }: Pick<Props, 'gallery'>) {
    const { t } = useSite();
    return (
        <SiteLayout>
            <PageHero eyebrow={t('gallery_eyebrow')} title={t('gallery_title')} />
            <Grid gallery={gallery} />
            <CtaBand />
        </SiteLayout>
    );
}
