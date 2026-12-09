import AnimatedContent from '@/components/reactbits/AnimatedContent';
import BookingForm from '@/components/site/booking-form';
import Markdown from '@/components/site/markdown';
import PageHero from '@/components/site/page-hero';
import { Eyebrow } from '@/components/site/section-heading';
import { PostGrid, Testimonials } from '@/components/site/sections';
import ServiceIcon from '@/components/site/service-icon';
import SiteLayout, { useSite } from '@/layouts/site-layout';
import { cn } from '@/lib/utils';
import type { ClinicItem, PostCard, ServiceCard } from '@/types/site';
import { Link } from '@inertiajs/react';
import { AlertTriangle, ArrowUpRight, BookOpen, Calculator, Check, MapPin, MessageCircle, Plus } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

type Pair = { title: string; text: string };

interface Props {
    service: ServiceCard & {
        body: string | null;
        facts: Pair[];
        symptoms: string[] | null;
        candidates: string[] | null;
        techniques: Pair[];
        steps: Pair[];
        recovery: Pair[];
        faqs: Pair[];
    };
    services: ServiceCard[];
    clinics: ClinicItem[];
    stories: { id: number; name: string; procedure: string | null; quote: string; rating: number }[];
    articles: PostCard[];
    [key: string]: unknown;
}

function Heading({ eyebrow, title, light = false }: { eyebrow: string; title: string; light?: boolean }) {
    return (
        <div className="max-w-3xl">
            <Eyebrow light={light}>{eyebrow}</Eyebrow>
            <h2 className={cn('font-display mt-5 text-4xl leading-[1.1] font-bold md:text-5xl', light ? 'text-ivory' : 'text-navy')}>{title}</h2>
        </div>
    );
}

function SectionNav({ items }: { items: { id: string; label: string }[] }) {
    const [active, setActive] = useState(items[0]?.id);
    useEffect(() => {
        const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), {
            rootMargin: '-45% 0px -50% 0px',
        });
        items.forEach((i) => {
            const el = document.getElementById(i.id);
            if (el) io.observe(el);
        });
        return () => io.disconnect();
    }, [items]);
    useEffect(() => {
        document.getElementById(`nav-${active}`)?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }, [active]);

    return (
        <nav className="border-navy/10 bg-ivory/90 sticky top-0 z-40 border-b backdrop-blur-xl">
            <div className="no-scrollbar mx-auto flex max-w-6xl gap-2 overflow-x-auto px-6 py-3">
                {items.map((i) => (
                    <a
                        key={i.id}
                        id={`nav-${i.id}`}
                        href={`#${i.id}`}
                        className={cn(
                            'shrink-0 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition',
                            active === i.id ? 'bg-navy text-ivory' : 'text-navy/70 hover:bg-navy/5 hover:text-navy',
                        )}
                    >
                        {i.label}
                    </a>
                ))}
            </div>
        </nav>
    );
}

function CandidateCheck({ items, isBariatric }: { items: string[]; isBariatric: boolean }) {
    const { t, base } = useSite();
    const [picked, setPicked] = useState<number[]>([]);
    const toggle = (i: number) => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
    const n = picked.length;
    const pct = items.length ? n / items.length : 0;
    const message = n === 0 ? t('sv_check_none') : n === 1 ? t('sv_check_some') : t('sv_check_many');
    const r = 52;
    const c = 2 * Math.PI * r;

    return (
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
            <ul className="space-y-3 lg:col-span-7">
                {items.map((item, i) => {
                    const on = picked.includes(i);
                    return (
                        <li key={item}>
                            <button
                                type="button"
                                onClick={() => toggle(i)}
                                aria-pressed={on}
                                className={cn(
                                    'flex w-full items-center gap-4 rounded-2xl border px-5 py-4 text-start text-lg transition-all duration-300',
                                    on
                                        ? 'border-copper bg-copper/15 text-ivory'
                                        : 'border-ivory/15 text-ivory/80 hover:border-ivory/35 hover:bg-ivory/[0.04]',
                                )}
                            >
                                <span
                                    className={cn(
                                        'grid size-7 shrink-0 place-items-center rounded-lg border transition',
                                        on ? 'border-copper bg-copper text-ivory' : 'border-ivory/30',
                                    )}
                                >
                                    {on && <Check className="size-4" />}
                                </span>
                                {item}
                            </button>
                        </li>
                    );
                })}
            </ul>
            <div className="border-ivory/10 bg-ivory/[0.04] flex flex-col items-center rounded-[1.75rem] border p-8 text-center lg:col-span-5">
                <svg viewBox="0 0 120 120" className="size-36 -rotate-90">
                    <circle cx="60" cy="60" r={r} fill="none" stroke="currentColor" strokeWidth="8" className="text-ivory/10" />
                    <circle
                        cx="60"
                        cy="60"
                        r={r}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={c}
                        strokeDashoffset={c * (1 - pct)}
                        className="text-copper transition-[stroke-dashoffset] duration-700"
                    />
                </svg>
                <p className="font-display -mt-24 mb-16 text-4xl font-bold">
                    {n}/{items.length}
                </p>
                <p className="text-ivory/50 text-xs">{t('sv_selected')}</p>
                <p className="font-display text-ivory mt-6 text-2xl leading-snug">{message}</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <a
                        href="#book"
                        className="bg-copper text-ivory hover:bg-copper-light inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold"
                    >
                        {t('book_now')} <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                    </a>
                    {isBariatric && (
                        <Link
                            href={`${base}/bmi-calculator`}
                            className="border-ivory/25 text-ivory hover:bg-ivory/10 inline-flex items-center gap-2 rounded-full border px-6 py-3 font-semibold"
                        >
                            <Calculator className="size-4" /> {t('nav_bmi')}
                        </Link>
                    )}
                </div>
                <p className="text-ivory/45 mt-8 text-sm leading-relaxed">{t('sv_check_note')}</p>
            </div>
        </div>
    );
}

function Faqs({ items }: { items: Pair[] }) {
    const [open, setOpen] = useState<number | null>(0);
    return (
        <div className="mt-12">
            {items.map((f, i) => {
                const isOpen = open === i;
                return (
                    <div key={f.title} className="border-navy/15 border-b">
                        <button
                            onClick={() => setOpen(isOpen ? null : i)}
                            className="flex w-full items-center justify-between gap-6 py-6 text-start"
                            aria-expanded={isOpen}
                        >
                            <span className="font-display text-navy text-xl md:text-2xl">{f.title}</span>
                            <span
                                className={cn(
                                    'grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-500',
                                    isOpen ? 'border-copper bg-copper text-ivory rotate-45' : 'border-navy/20 text-navy',
                                )}
                            >
                                <Plus className="size-4" />
                            </span>
                        </button>
                        <div className={cn('grid transition-all duration-500', isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
                            <div className="overflow-hidden">
                                <p className="text-navy/65 max-w-3xl pb-7 text-lg leading-relaxed">{f.text}</p>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

function Content({ service, services, clinics, stories, articles }: Props) {
    const { t, base, site } = useSite();
    const others = services.filter((s) => s.id !== service.id);
    const symptoms = service.symptoms ?? [];
    const candidates = service.candidates ?? [];
    const isBariatric = service.slug === 'bariatric-surgery';
    const whatsapp = site.contact.whatsapp
        ? `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(`${t('sv_ask_msg')} ${service.title}`)}`
        : null;

    const nav = useMemo(
        () =>
            [
                { id: 'overview', label: t('sv_overview'), show: true },
                { id: 'symptoms', label: t('sv_symptoms'), show: symptoms.length > 0 },
                { id: 'check', label: t('sv_check'), show: candidates.length > 0 },
                { id: 'techniques', label: t('sv_techniques'), show: service.techniques.length > 0 },
                { id: 'journey', label: t('sv_steps'), show: service.steps.length > 0 },
                { id: 'recovery', label: t('sv_recovery'), show: service.recovery.length > 0 },
                { id: 'questions', label: t('sv_faqs'), show: service.faqs.length > 0 },
                { id: 'book', label: t('book'), show: true },
            ].filter((i) => i.show),
        [t, symptoms.length, candidates.length, service],
    );

    return (
        <>
            <PageHero eyebrow={t('services_eyebrow')} title={service.title} lead={service.excerpt}>
                <div className="mt-10 flex flex-wrap gap-3">
                    <a
                        href="#book"
                        className="bg-copper text-ivory hover:bg-copper-light inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold"
                    >
                        {t('book_now')} <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                    </a>
                    {whatsapp && (
                        <a
                            href={whatsapp}
                            target="_blank"
                            rel="noopener"
                            className="border-ivory/25 text-ivory hover:bg-ivory/10 inline-flex items-center gap-2 rounded-full border px-7 py-3.5 font-semibold"
                        >
                            <MessageCircle className="size-4" /> {t('sv_ask')}
                        </a>
                    )}
                </div>
                {service.facts.length > 0 && (
                    <dl className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4">
                        {service.facts.map((f, i) => (
                            <AnimatedContent key={f.title} distance={30} delay={0.3 + i * 0.08}>
                                <div className="border-ivory/10 bg-ivory/[0.05] h-full rounded-2xl border p-5 backdrop-blur">
                                    <dt className="text-copper-light text-xs font-semibold">{f.title}</dt>
                                    <dd className="font-display text-ivory mt-2 text-lg leading-snug md:text-xl">{f.text}</dd>
                                </div>
                            </AnimatedContent>
                        ))}
                    </dl>
                )}
            </PageHero>

            <SectionNav items={nav} />

            <section id="overview" className="bg-ivory scroll-mt-16 py-24">
                <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-12">
                    <article className="lg:col-span-8">
                        {service.image && <img src={service.image} alt={service.title} className="mb-12 w-full rounded-[1.75rem] object-cover" />}
                        <Markdown source={service.body} className="text-lg" />
                    </article>
                    <aside className="space-y-6 lg:col-span-4">
                        <div className="border-navy/10 rounded-[1.75rem] border bg-white p-8 lg:sticky lg:top-24">
                            <span className="bg-cream grid size-14 place-items-center rounded-2xl">
                                <ServiceIcon name={service.icon} className="text-copper size-7" />
                            </span>
                            {service.highlights && service.highlights.length > 0 && (
                                <>
                                    <h3 className="text-copper mt-8 text-[11px] font-semibold tracking-[0.3em] uppercase">{t('key_benefits')}</h3>
                                    <ul className="mt-4 space-y-3">
                                        {service.highlights.map((h) => (
                                            <li key={h} className="text-navy/80 flex gap-3">
                                                <Check className="text-copper mt-0.5 size-4 shrink-0" /> {h}
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            )}
                            <a href="#book" className="bg-navy text-ivory hover:bg-steel mt-8 block rounded-full py-3.5 text-center font-semibold">
                                {t('book')}
                            </a>
                            <h3 className="text-copper mt-8 text-[11px] font-semibold tracking-[0.3em] uppercase">{t('sv_prepare')}</h3>
                            <div className="mt-4 space-y-1">
                                {[
                                    { href: `${base}/patient-guide`, label: t('nav_guide'), Icon: BookOpen },
                                    ...(isBariatric ? [{ href: `${base}/bmi-calculator`, label: t('nav_bmi'), Icon: Calculator }] : []),
                                    { href: `${base}/clinics`, label: t('nav_clinics'), Icon: MapPin },
                                ].map(({ href, label, Icon }) => (
                                    <Link
                                        key={href}
                                        href={href}
                                        className="group text-navy hover:bg-cream/50 flex items-center gap-3 rounded-xl px-3 py-2.5 font-semibold transition"
                                    >
                                        <Icon className="text-copper size-4" />
                                        <span className="flex-1">{label}</span>
                                        <ArrowUpRight className="text-navy/40 group-hover:text-copper size-4 transition rtl:-scale-x-100" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>
            </section>

            {symptoms.length > 0 && (
                <section id="symptoms" className="bg-cream/40 scroll-mt-16 py-24">
                    <div className="mx-auto max-w-6xl px-6">
                        <Heading eyebrow={t('sv_symptoms')} title={t('sv_symptoms_title')} />
                        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {symptoms.map((s, i) => (
                                <AnimatedContent key={s} distance={40} delay={i * 0.06}>
                                    <div className="border-navy/10 flex h-full gap-4 rounded-[1.5rem] border bg-white p-6">
                                        <span className="bg-cream text-copper font-display grid size-10 shrink-0 place-items-center rounded-xl text-lg font-bold">
                                            {i + 1}
                                        </span>
                                        <p className="text-navy text-lg leading-relaxed font-semibold">{s}</p>
                                    </div>
                                </AnimatedContent>
                            ))}
                        </div>
                        <p className="text-navy/70 mt-8 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50/70 px-5 py-4">
                            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-red-600" /> {t('sv_urgent')}
                        </p>
                    </div>
                </section>
            )}

            {candidates.length > 0 && (
                <section id="check" className="grain bg-navy-950 text-ivory relative scroll-mt-16 overflow-hidden py-24">
                    <div className="bg-copper/20 pointer-events-none absolute -end-32 top-0 size-[420px] rounded-full blur-[130px]" />
                    <div className="relative mx-auto max-w-6xl px-6">
                        <Heading eyebrow={t('sv_check')} title={t('sv_check_title')} light />
                        <p className="text-ivory/65 mt-5 max-w-2xl text-lg">{t('sv_check_lead')}</p>
                        <CandidateCheck items={candidates} isBariatric={isBariatric} />
                    </div>
                </section>
            )}

            {service.techniques.length > 0 && (
                <section id="techniques" className="bg-ivory scroll-mt-16 py-24">
                    <div className="mx-auto max-w-6xl px-6">
                        <Heading eyebrow={t('sv_techniques')} title={t('sv_techniques_title')} />
                        <div className="mt-12 grid gap-5 md:grid-cols-2">
                            {service.techniques.map((x, i) => (
                                <AnimatedContent key={x.title} distance={50} delay={i * 0.08}>
                                    <div className="group border-navy/10 hover:border-copper/50 relative h-full overflow-hidden rounded-[1.75rem] border bg-white p-8 transition">
                                        <span className="font-display text-navy/[0.06] absolute end-6 top-4 text-7xl font-bold">
                                            {String(i + 1).padStart(2, '0')}
                                        </span>
                                        <ServiceIcon name={service.icon} className="text-copper size-7" />
                                        <h3 className="font-display text-navy relative mt-6 text-2xl font-bold">{x.title}</h3>
                                        {x.text && <p className="text-navy/65 relative mt-3 text-lg leading-relaxed">{x.text}</p>}
                                    </div>
                                </AnimatedContent>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {service.steps.length > 0 && (
                <section id="journey" className="bg-cream/40 scroll-mt-16 py-24">
                    <div className="mx-auto max-w-6xl px-6">
                        <Heading eyebrow={t('sv_steps')} title={t('sv_steps_title')} />
                        <ol className={cn('relative mt-14 grid gap-8', service.steps.length >= 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4')}>
                            <span className="bg-copper/30 absolute inset-x-8 top-7 hidden h-px lg:block" aria-hidden />
                            {service.steps.map((s, i) => (
                                <AnimatedContent key={s.title} distance={40} delay={i * 0.1}>
                                    <li className="relative flex gap-5 lg:block">
                                        <span className="bg-navy text-ivory font-display ring-cream relative grid size-14 shrink-0 place-items-center rounded-full text-xl font-bold ring-8">
                                            {i + 1}
                                        </span>
                                        <div>
                                            <h3 className="font-display text-navy text-xl font-bold lg:mt-6">{s.title}</h3>
                                            {s.text && <p className="text-navy/65 mt-2 leading-relaxed">{s.text}</p>}
                                        </div>
                                    </li>
                                </AnimatedContent>
                            ))}
                        </ol>
                    </div>
                </section>
            )}

            {service.recovery.length > 0 && (
                <section id="recovery" className="bg-ivory scroll-mt-16 py-24">
                    <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-12">
                        <div className="lg:col-span-5">
                            <div className="lg:sticky lg:top-28">
                                <Heading eyebrow={t('sv_recovery')} title={t('sv_recovery_title')} />
                                <p className="text-navy/55 mt-6 text-lg">{t('sv_recovery_note')}</p>
                            </div>
                        </div>
                        <ol className="border-copper/30 relative space-y-10 border-s-2 ps-8 lg:col-span-7">
                            {service.recovery.map((r, i) => (
                                <AnimatedContent key={r.title} distance={40} delay={i * 0.08}>
                                    <li className="relative">
                                        <span className="bg-copper ring-ivory absolute -start-[2.6rem] top-1.5 size-4 rounded-full ring-4" />
                                        <span className="bg-navy text-ivory inline-block rounded-full px-4 py-1.5 text-sm font-semibold">
                                            {r.title}
                                        </span>
                                        {r.text && <p className="text-navy/75 mt-3 text-lg leading-relaxed">{r.text}</p>}
                                    </li>
                                </AnimatedContent>
                            ))}
                        </ol>
                    </div>
                </section>
            )}

            {service.faqs.length > 0 && (
                <section id="questions" className="bg-cream/40 scroll-mt-16 py-24">
                    <div className="mx-auto max-w-4xl px-6">
                        <Heading eyebrow={t('sv_faqs')} title={t('sv_faqs_title')} />
                        <Faqs items={service.faqs} />
                        <Link href={`${base}/faq`} className="text-copper mt-8 inline-flex items-center gap-2 font-semibold">
                            {t('all_questions')} <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                        </Link>
                    </div>
                </section>
            )}

            {stories.length > 0 && <Testimonials items={stories} more />}

            {articles.length > 0 && (
                <section className="bg-ivory py-24">
                    <div className="mx-auto max-w-6xl px-6">
                        <Heading eyebrow={t('nav_journal')} title={t('sv_read')} />
                        <div className="mt-12">
                            <PostGrid posts={articles} />
                        </div>
                    </div>
                </section>
            )}

            {others.length > 0 && (
                <section className="bg-cream/40 py-24">
                    <div className="mx-auto max-w-6xl px-6">
                        <h2 className="text-copper text-[11px] font-semibold tracking-[0.3em] uppercase">{t('other_specialties')}</h2>
                        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {others.map((s, i) => (
                                <AnimatedContent key={s.id} distance={40} delay={i * 0.06}>
                                    <Link
                                        href={`${base}/services/${s.slug}`}
                                        className="group border-navy/10 hover:border-copper/50 flex h-full flex-col overflow-hidden rounded-[1.5rem] border bg-white transition"
                                    >
                                        {s.image && (
                                            <img
                                                src={s.image}
                                                alt=""
                                                loading="lazy"
                                                className="aspect-[16/9] w-full object-cover transition duration-700 group-hover:scale-105"
                                            />
                                        )}
                                        <div className="p-6">
                                            <ServiceIcon name={s.icon} className="text-copper size-6" />
                                            <span className="font-display text-navy group-hover:text-copper mt-4 block text-xl">{s.title}</span>
                                        </div>
                                    </Link>
                                </AnimatedContent>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <section id="book" className="grain bg-navy-950 text-ivory relative scroll-mt-16 py-24">
                <div className="mx-auto max-w-4xl px-6">
                    <h2 className="font-display mb-10 text-4xl font-bold md:text-5xl">{t('booking_title')}</h2>
                    <BookingForm clinics={clinics} services={services} defaultService={service.id} />
                </div>
            </section>
        </>
    );
}

export default function ServicePage(props: Props) {
    return (
        <SiteLayout>
            <Content {...props} />
        </SiteLayout>
    );
}
