import AnimatedContent from '@/components/reactbits/AnimatedContent';
import PageHero from '@/components/site/page-hero';
import SectionHeading from '@/components/site/section-heading';
import { type Props } from '@/components/site/sections';
import SiteLayout, { useSite } from '@/layouts/site-layout';
import { cn } from '@/lib/utils';
import { useForm } from '@inertiajs/react';
import { CheckCircle2, LoaderCircle, Star } from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';

type Item = Props['testimonials'][number];

function Summary({ items }: { items: Item[] }) {
    const { t } = useSite();
    const avg = items.length ? items.reduce((a, x) => a + x.rating, 0) / items.length : 0;
    return (
        <div className="border-ivory/15 mt-10 inline-flex items-center gap-6 rounded-3xl border px-6 py-4">
            <span className="font-display text-cream text-5xl font-bold" dir="ltr">
                {avg.toFixed(1)}
            </span>
            <span>
                <span className="text-copper flex gap-1">
                    {Array.from({ length: 5 }).map((_, k) => (
                        <Star key={k} className={cn('size-4', k < Math.round(avg) && 'fill-current')} />
                    ))}
                </span>
                <span className="text-ivory/60 mt-1 block text-xs font-semibold">
                    {t('avg_rating')} · {items.length} {t('reviews')}
                </span>
            </span>
        </div>
    );
}

function Wall({ items }: { items: Item[] }) {
    const { t } = useSite();
    const procs = useMemo(() => Array.from(new Set(items.map((x) => x.procedure).filter(Boolean))) as string[], [items]);
    const [proc, setProc] = useState<string | null>(null);
    const shown = proc ? items.filter((x) => x.procedure === proc) : items;
    return (
        <section className="bg-ivory py-20 md:py-28">
            <div className="mx-auto max-w-7xl px-6">
                {procs.length > 1 && (
                    <div className="mb-12 flex flex-wrap gap-2">
                        {[null, ...procs].map((p) => (
                            <button
                                key={p ?? 'all'}
                                onClick={() => setProc(p)}
                                className={cn(
                                    'rounded-full border px-5 py-2.5 text-sm font-bold transition',
                                    proc === p ? 'border-navy bg-navy text-ivory' : 'border-navy/15 text-navy hover:border-copper',
                                )}
                            >
                                {p ?? t('all')}
                            </button>
                        ))}
                    </div>
                )}
                <div className="columns-1 gap-5 md:columns-2 lg:columns-3">
                    {shown.map((x, i) => (
                        <AnimatedContent key={x.id} distance={50} delay={(i % 3) * 0.08} className="mb-5 break-inside-avoid">
                            <figure className="border-navy/10 rounded-[1.75rem] border bg-white p-8">
                                <div className="text-copper flex gap-1">
                                    {Array.from({ length: x.rating }).map((_, k) => (
                                        <Star key={k} className="size-4 fill-current" />
                                    ))}
                                </div>
                                <blockquote className="font-display text-navy mt-5 text-xl leading-relaxed">“{x.quote}”</blockquote>
                                <figcaption className="border-navy/10 mt-6 flex items-center gap-4 border-t pt-5">
                                    <span className="bg-navy text-cream grid size-11 place-items-center rounded-full font-bold">
                                        {x.name.charAt(0)}
                                    </span>
                                    <span>
                                        <span className="text-navy block font-bold">{x.name}</span>
                                        <span className="text-navy/55 block text-xs">{x.procedure}</span>
                                    </span>
                                </figcaption>
                            </figure>
                        </AnimatedContent>
                    ))}
                </div>
                <p className="text-navy/45 mt-6 text-center text-xs">{t('testimonials_note')}</p>
            </div>
        </section>
    );
}

const input =
    'w-full rounded-2xl border border-ivory/15 bg-ivory/[0.04] px-4 py-3.5 text-ivory placeholder:text-ivory/30 outline-none transition focus:border-copper focus:ring-4 focus:ring-copper/15';

function ReviewForm() {
    const { t, base } = useSite();
    const [sent, setSent] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({ name: '', phone: '', procedure: '', quote: '', rating: 5, website: '' });
    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(`${base}/testimonials`, {
            preserveScroll: true,
            onSuccess: () => {
                setSent(true);
                reset();
            },
        });
    };
    const label = 'text-cream/70 mb-2 block text-[11px] font-bold tracking-[0.18em] uppercase';
    const err = (k: keyof typeof errors) => errors[k] && <span className="mt-1.5 block text-xs text-red-300">{errors[k]}</span>;

    return (
        <section className="grain bg-navy-950 text-ivory relative overflow-hidden py-24 md:py-32">
            <div className="bg-copper/20 pointer-events-none absolute end-[-10%] -top-40 size-[560px] rounded-full blur-[140px]" />
            <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12">
                <div className="lg:col-span-5">
                    <SectionHeading eyebrow={t('review_eyebrow')} title={t('review_title')} lead={t('review_lead')} light />
                </div>
                <div className="lg:col-span-7">
                    {sent ? (
                        <div className="border-copper/30 flex min-h-[360px] flex-col items-center justify-center rounded-[2rem] border p-10 text-center">
                            <CheckCircle2 className="text-copper size-14" strokeWidth={1.2} />
                            <p className="font-display mt-6 text-2xl">{t('review_thanks')}</p>
                        </div>
                    ) : (
                        <form
                            onSubmit={submit}
                            className="border-ivory/10 bg-ivory/[0.03] grid gap-5 rounded-[2rem] border p-6 md:grid-cols-2 md:p-10"
                        >
                            <div className="md:col-span-2">
                                <span className={label}>{t('f_rating')}</span>
                                <div className="flex gap-2" dir="ltr">
                                    {[1, 2, 3, 4, 5].map((n) => (
                                        <button
                                            type="button"
                                            key={n}
                                            onClick={() => setData('rating', n)}
                                            aria-label={`${n}`}
                                            className="text-copper transition hover:scale-110"
                                        >
                                            <Star className={cn('size-8', n <= data.rating && 'fill-current')} />
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <label>
                                <span className={label}>{t('f_name')}</span>
                                <input
                                    className={input}
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    required
                                    maxLength={80}
                                />
                                {err('name')}
                            </label>
                            <label>
                                <span className={label}>{t('f_phone_opt')}</span>
                                <input
                                    className={input}
                                    dir="ltr"
                                    inputMode="tel"
                                    value={data.phone}
                                    onChange={(e) => setData('phone', e.target.value)}
                                />
                            </label>
                            <label className="md:col-span-2">
                                <span className={label}>{t('f_procedure')}</span>
                                <input
                                    className={input}
                                    value={data.procedure}
                                    onChange={(e) => setData('procedure', e.target.value)}
                                    maxLength={120}
                                />
                            </label>
                            <label className="md:col-span-2">
                                <span className={label}>{t('f_quote')}</span>
                                <textarea
                                    className={cn(input, 'min-h-36')}
                                    value={data.quote}
                                    onChange={(e) => setData('quote', e.target.value)}
                                    required
                                    minLength={20}
                                    maxLength={1500}
                                />
                                {err('quote')}
                            </label>
                            <input
                                type="text"
                                tabIndex={-1}
                                autoComplete="off"
                                className="hidden"
                                value={data.website}
                                onChange={(e) => setData('website', e.target.value)}
                            />
                            <button
                                disabled={processing}
                                className="bg-copper text-ivory hover:bg-copper-light inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 font-bold transition disabled:opacity-60 md:col-span-2"
                            >
                                {processing && <LoaderCircle className="size-4 animate-spin" />}
                                {processing ? t('sending') : t('send_review')}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}

export default function TestimonialsPage({ testimonials }: Pick<Props, 'testimonials'>) {
    const { t } = useSite();
    return (
        <SiteLayout>
            <PageHero eyebrow={t('testimonials_eyebrow')} title={t('testimonials_title')} lead={t('stories_lead')}>
                {testimonials.length > 0 && <Summary items={testimonials} />}
            </PageHero>
            <Wall items={testimonials} />
            <ReviewForm />
        </SiteLayout>
    );
}
