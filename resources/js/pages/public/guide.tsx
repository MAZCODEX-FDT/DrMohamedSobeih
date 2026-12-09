import PageHero from '@/components/site/page-hero';
import { CtaBand } from '@/components/site/sections';
import SiteLayout, { useSite } from '@/layouts/site-layout';
import { cn } from '@/lib/utils';
import type { GuideItem } from '@/types/site';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { AlertTriangle, Check, Phone, Printer, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

type Stage = 'before' | 'day' | 'after';
const STORE = 'guide-progress';

function Checklist() {
    const { site, t } = useSite();
    const guide = site.guide ?? {};
    const stages: { key: Stage; label: string; items: GuideItem[] }[] = [
        { key: 'before', label: t('guide_before'), items: guide.before ?? [] },
        { key: 'day', label: t('guide_day'), items: guide.day ?? [] },
        { key: 'after', label: t('guide_after'), items: guide.after ?? [] },
    ];
    const [active, setActive] = useState<Stage>('before');
    const [done, setDone] = useState<Record<string, boolean>>({});
    const listRef = useRef<HTMLOListElement>(null);

    useEffect(() => {
        try {
            setDone(JSON.parse(localStorage.getItem(STORE) || '{}'));
        } catch {
            /* ignore broken storage */
        }
    }, []);
    const toggle = (id: string) => {
        const next = { ...done, [id]: !done[id] };
        setDone(next);
        localStorage.setItem(STORE, JSON.stringify(next));
    };
    const reset = () => {
        setDone({});
        localStorage.removeItem(STORE);
    };

    useGSAP(() => gsap.from('.guide-item', { y: 24, autoAlpha: 0, stagger: 0.06, duration: 0.6, ease: 'expo.out' }), {
        scope: listRef,
        dependencies: [active],
        revertOnUpdate: true,
    });

    const all = stages.flatMap((s) => s.items.map((_, i) => `${s.key}-${i}`));
    const total = all.length || 1;
    const count = all.filter((id) => done[id]).length;
    const current = stages.find((s) => s.key === active)!;

    return (
        <section className="bg-ivory py-20 md:py-28 print:py-0">
            <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12">
                <aside className="lg:col-span-4 print:hidden">
                    <div className="lg:sticky lg:top-28">
                        <div className="border-navy/10 rounded-[1.75rem] border bg-white p-8">
                            <div className="flex items-end justify-between">
                                <span className="font-display text-navy text-6xl font-bold" dir="ltr">
                                    {Math.round((count / total) * 100)}%
                                </span>
                                <span className="text-navy/50 text-sm font-semibold">
                                    {count}/{all.length} {t('guide_done')}
                                </span>
                            </div>
                            <div className="bg-navy/10 mt-5 h-2 overflow-hidden rounded-full">
                                <div
                                    className="bg-copper h-full rounded-full transition-all duration-700"
                                    style={{ width: `${(count / total) * 100}%` }}
                                />
                            </div>
                            <div className="mt-8 space-y-2">
                                {stages.map((s, i) => {
                                    const n = s.items.filter((_, k) => done[`${s.key}-${k}`]).length;
                                    return (
                                        <button
                                            key={s.key}
                                            onClick={() => setActive(s.key)}
                                            className={cn(
                                                'flex w-full items-center justify-between rounded-2xl px-5 py-4 text-start font-bold transition',
                                                active === s.key ? 'bg-navy text-ivory' : 'text-navy hover:bg-cream/60',
                                            )}
                                        >
                                            <span className="flex items-center gap-4">
                                                <span className="font-display text-copper text-sm">0{i + 1}</span>
                                                {s.label}
                                            </span>
                                            <span className={cn('text-xs', active === s.key ? 'text-ivory/60' : 'text-navy/45')}>
                                                {n}/{s.items.length}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                            <div className="mt-6 flex gap-2">
                                <button
                                    onClick={() => window.print()}
                                    className="border-navy/15 text-navy hover:border-copper inline-flex flex-1 items-center justify-center gap-2 rounded-full border px-4 py-3 text-sm font-bold"
                                >
                                    <Printer className="size-4" /> {t('guide_print')}
                                </button>
                                <button
                                    onClick={reset}
                                    className="border-navy/15 text-navy/70 hover:border-copper inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-bold"
                                >
                                    <RotateCcw className="size-4" /> {t('guide_reset')}
                                </button>
                            </div>
                        </div>
                    </div>
                </aside>

                <div className="lg:col-span-8">
                    <h2 className="font-display text-navy text-4xl md:text-5xl print:hidden">{current.label}</h2>
                    <ol ref={listRef} className="mt-10 space-y-4 print:hidden">
                        {current.items.map((item, i) => {
                            const id = `${active}-${i}`;
                            const checked = !!done[id];
                            return (
                                <li key={id} className="guide-item">
                                    <button
                                        onClick={() => toggle(id)}
                                        aria-pressed={checked}
                                        className={cn(
                                            'group flex w-full items-start gap-5 rounded-[1.5rem] border p-6 text-start transition-all duration-500 md:p-7',
                                            checked ? 'border-copper/40 bg-cream/50' : 'border-navy/10 hover:border-copper/40 bg-white',
                                        )}
                                    >
                                        <span
                                            className={cn(
                                                'grid size-9 shrink-0 place-items-center rounded-full border-2 transition-all duration-500',
                                                checked ? 'border-copper bg-copper text-ivory scale-110' : 'border-navy/20 text-transparent',
                                            )}
                                        >
                                            <Check className="size-4" strokeWidth={3} />
                                        </span>
                                        <span>
                                            <span
                                                className={cn(
                                                    'font-display text-navy block text-2xl transition',
                                                    checked && 'text-navy/50 decoration-copper/60 line-through',
                                                )}
                                            >
                                                {item.title}
                                            </span>
                                            <span className="text-navy/65 mt-2 block text-lg leading-relaxed">{item.text}</span>
                                        </span>
                                    </button>
                                </li>
                            );
                        })}
                    </ol>

                    {/* Print version: every stage, plain list */}
                    <div className="hidden print:block">
                        {stages.map((s) => (
                            <div key={s.key} className="mb-8">
                                <h2 className="text-2xl font-bold">{s.label}</h2>
                                <ul className="mt-3 list-disc ps-6">
                                    {s.items.map((it, i) => (
                                        <li key={i} className="mb-2">
                                            <b>{it.title}:</b> {it.text}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {(guide.warnings ?? []).length > 0 && <Warnings items={guide.warnings!} />}
                </div>
            </div>
        </section>
    );
}

function Warnings({ items }: { items: GuideItem[] }) {
    const { site, t } = useSite();
    return (
        <div className="bg-rust/[0.07] border-rust/25 mt-14 rounded-[2rem] border p-8 md:p-10">
            <div className="flex items-center gap-4">
                <span className="bg-rust text-ivory grid size-12 place-items-center rounded-full">
                    <AlertTriangle className="size-5" />
                </span>
                <h3 className="font-display text-navy text-2xl md:text-3xl">{t('warning_title')}</h3>
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {items.map((w, i) => (
                    <li key={i} className="rounded-2xl bg-white/70 p-5">
                        <span className="text-navy block font-bold">{w.title}</span>
                        <span className="text-navy/65 mt-1 block text-sm leading-relaxed">{w.text}</span>
                    </li>
                ))}
            </ul>
            <a
                href={`tel:${site.contact.phone}`}
                className="bg-rust text-ivory mt-8 inline-flex items-center gap-3 rounded-full px-6 py-3.5 font-bold print:hidden"
            >
                <Phone className="size-4" /> <span dir="ltr">{site.contact.phone}</span>
            </a>
            <p className="text-navy/55 mt-4 text-xs">{site.contact.emergency_note}</p>
        </div>
    );
}

export default function GuidePage() {
    const { t } = useSite();
    return (
        <SiteLayout>
            <div className="print:hidden">
                <PageHero eyebrow={t('guide_eyebrow')} title={t('guide_title')} lead={t('guide_lead')} />
            </div>
            <Checklist />
            <div className="print:hidden">
                <CtaBand />
            </div>
        </SiteLayout>
    );
}
