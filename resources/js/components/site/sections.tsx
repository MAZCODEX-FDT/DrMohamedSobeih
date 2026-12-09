import AnimatedContent from '@/components/reactbits/AnimatedContent';
import Aurora from '@/components/reactbits/Aurora';
import BlurText from '@/components/reactbits/BlurText';
import CountUp from '@/components/reactbits/CountUp';
import LogoLoop from '@/components/reactbits/LogoLoop';
import Magnet from '@/components/reactbits/Magnet';
import ScrollReveal from '@/components/reactbits/ScrollReveal';
import ShinyText from '@/components/reactbits/ShinyText';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import BookingForm from '@/components/site/booking-form';
import DoctorPortrait from '@/components/site/doctor-portrait';
import SectionHeading, { Eyebrow } from '@/components/site/section-heading';
import ServiceIcon from '@/components/site/service-icon';
import { useSite } from '@/layouts/site-layout';
import { cn } from '@/lib/utils';
import type { ClinicItem, PostCard, ServiceCard } from '@/types/site';
import { useGSAP } from '@gsap/react';
import { Link } from '@inertiajs/react';
import { gsap } from 'gsap';
import { ArrowDown, ArrowUpRight, MapPin, Phone, Plus, Quote, Star } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export interface Props {
    services: ServiceCard[];
    clinics: ClinicItem[];
    testimonials: { id: number; name: string; procedure: string | null; quote: string; rating: number }[];
    faqs: { id: number; question: string; answer: string }[];
    gallery: { id: number; title: string | null; category: string | null; image: string }[];
    posts: PostCard[];
    [key: string]: unknown;
}

export function useIsDesktop() {
    const [desktop, setDesktop] = useState(false);
    useEffect(() => {
        const mq = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
        const update = () => setDesktop(mq.matches);
        update();
        mq.addEventListener('change', update);
        return () => mq.removeEventListener('change', update);
    }, []);
    return desktop;
}

/** Pill link to a full page, shown at the end of a home-page teaser section. */
export function MoreLink({ href, label, light = false, className }: { href: string; label: string; light?: boolean; className?: string }) {
    return (
        <Link
            href={href}
            className={cn(
                'group inline-flex items-center gap-3 rounded-full border px-6 py-3 text-sm font-bold transition',
                light ? 'border-ivory/20 text-ivory hover:border-copper' : 'border-navy/15 text-navy hover:border-copper',
                className,
            )}
        >
            {label}
            <span className="bg-copper text-ivory grid size-7 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="size-3.5 rtl:-scale-x-100" />
            </span>
        </Link>
    );
}

/* ---------------------------------- Hero --------------------------------- */
export function Hero() {
    const { site, t, locale, base } = useSite();
    const ref = useRef<HTMLElement>(null);
    const desktop = useIsDesktop();

    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add('(prefers-reduced-motion: no-preference)', () => {
                gsap.from('.hero-fade', { y: 30, autoAlpha: 0, duration: 1.2, stagger: 0.12, ease: 'expo.out', delay: 0.4 });
                gsap.from('.hero-portrait', { clipPath: 'inset(100% 0 0 0)', duration: 1.6, ease: 'expo.inOut', delay: 0.2 });
                gsap.to('.hero-portrait img, .hero-portrait svg', {
                    yPercent: 12,
                    ease: 'none',
                    scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
                });
                gsap.to('.hero-content', {
                    yPercent: -18,
                    autoAlpha: 0.2,
                    ease: 'none',
                    scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
                });
                gsap.to('.hero-ring-text', { rotate: 360, duration: 40, repeat: -1, ease: 'none' });
            });
            return () => mm.revert();
        },
        { scope: ref },
    );

    const ringText = `MD · MRCS (ENG) · ATLS · CCRISP · `;

    return (
        <section ref={ref} id="top" className="grain bg-navy-950 text-ivory relative isolate min-h-[100svh] overflow-hidden">
            <div className="absolute inset-0 -z-10">
                {desktop ? (
                    <Aurora
                        colorStops={['#2C4A7C', '#B87333', '#001F5B']}
                        amplitude={0.9}
                        blend={0.6}
                        speed={0.35}
                        opacity={0.55}
                        mouseInteraction={false}
                    />
                ) : (
                    <div className="h-full w-full bg-[radial-gradient(80%_60%_at_70%_0%,rgba(184,115,51,0.35),transparent_60%),radial-gradient(70%_60%_at_10%_20%,rgba(44,74,124,0.6),transparent_60%)]" />
                )}
                <div className="via-navy-950/40 to-navy-950 absolute inset-0 bg-gradient-to-b from-transparent" />
            </div>

            <div className="mx-auto grid min-h-[100svh] max-w-7xl items-center gap-12 px-6 pt-32 pb-24 lg:grid-cols-12 lg:pt-28">
                <div className="hero-content lg:col-span-7">
                    <div className="hero-fade">
                        <Eyebrow light>{site.hero.eyebrow}</Eyebrow>
                    </div>
                    <h1 className="mt-7">
                        <BlurText
                            key={locale}
                            text={site.hero.headline}
                            animateBy="words"
                            delay={110}
                            trigger="load"
                            className="font-display text-ivory text-[2.75rem] leading-[1.02] font-bold tracking-[-0.03em] sm:text-6xl lg:text-[5.4rem] rtl:gap-y-3 rtl:leading-[1.5]"
                        />
                    </h1>
                    <p className="hero-fade text-ivory/70 mt-7 max-w-xl text-base leading-relaxed md:text-lg">{site.hero.subheadline}</p>
                    <div className="hero-fade mt-10 flex flex-wrap items-center gap-4">
                        <Magnet padding={60} magnetStrength={5}>
                            <Link
                                href={`${base}/book`}
                                className="group bg-copper text-ivory shadow-copper/30 hover:bg-copper-light inline-flex items-center gap-3 rounded-full py-2 ps-7 pe-2 font-semibold shadow-2xl transition"
                            >
                                {site.hero.cta_primary}
                                <span className="bg-ivory text-navy grid size-10 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-45">
                                    <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                                </span>
                            </Link>
                        </Magnet>
                        <a
                            href="#services"
                            className="border-ivory/20 text-ivory/85 hover:border-cream hover:text-ivory rounded-full border px-7 py-4 text-sm font-semibold transition"
                        >
                            {site.hero.cta_secondary}
                        </a>
                    </div>
                    <div className="hero-fade text-ivory/55 mt-12 flex flex-wrap gap-x-8 gap-y-3 text-xs">
                        {site.doctor.credentials.slice(0, 3).map((c) => (
                            <span key={c} className="flex items-center gap-2">
                                <span className="bg-copper size-1.5 rounded-full" /> {c}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
                    <svg
                        viewBox="0 0 300 300"
                        direction="ltr"
                        className="text-cream/70 pointer-events-none absolute -top-10 -right-6 z-10 size-36 md:size-44 rtl:right-auto rtl:-left-6"
                        aria-hidden
                    >
                        <defs>
                            <path id="circle" d="M150,150 m-120,0 a120,120 0 1,1 240,0 a120,120 0 1,1 -240,0" />
                        </defs>
                        <g className="hero-ring-text" style={{ transformOrigin: '150px 150px' }}>
                            <text
                                fontSize="19"
                                letterSpacing="5"
                                fill="currentColor"
                                style={{ fontFamily: 'Manrope', direction: 'ltr', unicodeBidi: 'bidi-override' }}
                            >
                                <textPath href="#circle" textLength="750" lengthAdjust="spacing">
                                    {ringText}
                                </textPath>
                            </text>
                        </g>
                        <circle cx="150" cy="150" r="46" fill="#B87333" />
                        <path
                            d="M128 172V128l22 24 22-24v44"
                            fill="none"
                            stroke="#FBF6EC"
                            strokeWidth="5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    <div className="hero-portrait relative">
                        <DoctorPortrait
                            src={site.doctor.photo}
                            name={site.doctor.name}
                            className="shadow-[0_40px_120px_-30px_rgba(184,115,51,0.45)]"
                        />
                        <div className="border-ivory/10 bg-navy-950/70 absolute start-6 end-6 -bottom-6 rounded-2xl border p-4 backdrop-blur-xl">
                            <div className="font-display text-ivory text-lg">{site.doctor.name}</div>
                            <div className="text-cream/70 mt-0.5 text-xs">{site.doctor.title}</div>
                        </div>
                    </div>
                </div>
            </div>

            <a
                href="#about"
                className="text-ivory/50 absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-[0.4em] uppercase md:flex"
            >
                {t('scroll')}
                <ArrowDown className="text-copper size-4 animate-bounce" />
            </a>
        </section>
    );
}

/* -------------------------------- Marquee -------------------------------- */
export function CredentialsMarquee() {
    const { site } = useSite();
    const items = [...site.doctor.credentials, ...(site.pillars ?? []).map((p) => p.title)].map((c) => ({
        node: (
            <span className="font-display text-navy flex items-center gap-10 text-2xl font-bold whitespace-nowrap md:text-3xl">
                {c} <span className="text-copper">✦</span>
            </span>
        ),
        title: c,
    }));
    return (
        <div className="border-copper/20 bg-cream/60 border-y py-7" dir="ltr">
            <LogoLoop logos={items} speed={40} gap={40} logoHeight={36} pauseOnHover fadeOut fadeOutColor="#F7E9CC" ariaLabel="Credentials" />
        </div>
    );
}

/* --------------------------------- About --------------------------------- */
export function About({ compact = false }: { compact?: boolean }) {
    const { site, t, base } = useSite();
    const ref = useRef<HTMLElement>(null);
    useGSAP(
        () => {
            gsap.from('.cred-item', {
                x: (i, el) => (getComputedStyle(el).direction === 'rtl' ? 40 : -40),
                autoAlpha: 0,
                stagger: 0.08,
                duration: 0.9,
                ease: 'expo.out',
                scrollTrigger: { trigger: '.cred-list', start: 'top 80%' },
            });
        },
        { scope: ref },
    );
    const all = site.doctor.bio.split(/\n{2,}/);
    const paragraphs = compact ? all.slice(0, 1) : all;

    return (
        <section ref={ref} id="about" className="bg-ivory relative py-28 md:py-40">
            <div className="mx-auto max-w-6xl px-6">
                <Eyebrow>{t('about_eyebrow')}</Eyebrow>
                <ScrollReveal
                    baseOpacity={0.12}
                    enableBlur
                    blurStrength={6}
                    baseRotation={0}
                    containerClassName="mt-8"
                    textClassName="font-display !text-3xl md:!text-5xl lg:!text-[3.6rem] !leading-[1.15] !font-bold tracking-[-0.02em] text-navy"
                >
                    {site.about.statement}
                </ScrollReveal>
            </div>

            <div className="mx-auto mt-24 grid max-w-7xl gap-16 px-6 lg:grid-cols-12">
                <div className="lg:col-span-5">
                    <div className="lg:sticky lg:top-28">
                        <DoctorPortrait src={site.doctor.portrait || site.doctor.photo} name={site.doctor.name} className="max-w-md" />
                        <figure className="border-copper mt-8 max-w-md border-s-2 ps-6">
                            <Quote className="text-copper size-6" />
                            <blockquote className="font-display text-navy mt-3 text-xl leading-snug italic">{site.doctor.quote}</blockquote>
                            <figcaption className="text-navy/60 mt-3 text-sm">{site.doctor.name}</figcaption>
                        </figure>
                    </div>
                </div>
                <div className="lg:col-span-7">
                    <h2 className="font-display text-navy text-4xl leading-tight font-bold md:text-5xl">{site.doctor.name}</h2>
                    <p className="text-copper mt-3 font-semibold">{site.doctor.title}</p>
                    <p className="text-navy/60 mt-1 text-sm">{site.doctor.subtitle}</p>
                    <div className="text-navy/75 mt-10 space-y-6 text-lg leading-[1.9]">
                        {paragraphs.map((p, i) => (
                            <AnimatedContent key={i} distance={40} duration={1} delay={i * 0.05}>
                                <p>{p}</p>
                            </AnimatedContent>
                        ))}
                    </div>
                    {compact && <MoreLink href={`${base}/about`} label={t('meet_surgeon')} className="mt-10" />}

                    <h3 className="text-copper mt-16 text-[11px] font-semibold tracking-[0.3em] uppercase">{t('credentials')}</h3>
                    <ul className="cred-list divide-navy/10 border-navy/10 mt-6 divide-y border-y">
                        {site.doctor.credentials.map((c, i) => (
                            <li key={c} className="cred-item group flex items-center gap-6 py-5">
                                <span className="font-display text-copper w-8 text-sm tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                                <span className="text-navy text-lg transition-transform duration-500 group-hover:translate-x-2 rtl:group-hover:-translate-x-2">
                                    {c}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

/* --------------------------------- Stats --------------------------------- */
export function Stats() {
    const { site } = useSite();
    return (
        <section className="grain bg-navy text-ivory relative py-20">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-12 px-6 md:grid-cols-4">
                {site.stats.map((s, i) => (
                    <div key={i} className={cn('px-4 text-center md:px-8', i > 0 && 'md:border-ivory/10 md:border-s')}>
                        <div className="font-display text-cream text-6xl font-bold md:text-7xl" dir="ltr">
                            <CountUp to={Number(s.value) || 0} duration={2.2} />
                            <span className="text-copper">{s.suffix}</span>
                        </div>
                        <div className="text-ivory/60 mt-3 text-sm">{s.label}</div>
                    </div>
                ))}
            </div>
        </section>
    );
}

/* ------------------------------- Services -------------------------------- */
export function Services({ services }: { services: ServiceCard[] }) {
    const { t, base, dir } = useSite();
    const ref = useRef<HTMLElement>(null);
    const track = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
                const el = track.current!;
                const distance = () => Math.max(0, el.scrollWidth - window.innerWidth + 96);
                const sign = dir === 'rtl' ? 1 : -1;
                gsap.to(el, {
                    x: () => sign * distance(),
                    ease: 'none',
                    scrollTrigger: {
                        trigger: ref.current,
                        start: 'top top',
                        end: () => `+=${distance()}`,
                        pin: true,
                        scrub: 1,
                        invalidateOnRefresh: true,
                    },
                });
                gsap.to('.svc-progress', {
                    scaleX: 1,
                    ease: 'none',
                    scrollTrigger: { trigger: ref.current, start: 'top top', end: () => `+=${distance()}`, scrub: true },
                });
            });
            return () => mm.revert();
        },
        { scope: ref, dependencies: [services.length, dir] },
    );

    return (
        <section
            ref={ref}
            id="services"
            className="grain bg-navy-950 text-ivory relative overflow-hidden py-24 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0"
        >
            <div className="mx-auto w-full max-w-7xl px-6">
                <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                    <SectionHeading eyebrow={t('services_eyebrow')} title={t('services_title')} light className="max-w-2xl" />
                    <div className="max-w-sm">
                        <p className="text-ivory/60">{t('services_lead')}</p>
                        <MoreLink href={`${base}/services`} label={t('all_specialties')} light className="mt-6" />
                    </div>
                </div>
                <div className="bg-ivory/10 mt-8 hidden h-px w-full lg:block">
                    <div className="svc-progress bg-copper h-px origin-left scale-x-0 rtl:origin-right" />
                </div>
            </div>
            <div
                ref={track}
                className="mt-12 flex flex-col gap-5 px-6 lg:w-max lg:flex-row lg:gap-6 lg:ps-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]"
            >
                {services.map((s, i) => (
                    <Link key={s.id} href={`${base}/services/${s.slug}`} className="block lg:w-[400px]">
                        <SpotlightCard
                            theme="dark"
                            spotlightColor="rgba(184, 115, 51, 0.35)"
                            intensity={0.25}
                            className="!border-ivory/10 !bg-navy/60 !h-full !rounded-[1.75rem] !p-0"
                        >
                            <div className="flex h-full min-h-[420px] flex-col p-8">
                                <div className="flex items-start justify-between">
                                    <span className="border-copper/40 bg-copper/10 grid size-14 place-items-center rounded-2xl border">
                                        <ServiceIcon name={s.icon} className="text-copper size-7" />
                                    </span>
                                    <span className="font-display text-ivory/10 text-5xl font-bold">{String(i + 1).padStart(2, '0')}</span>
                                </div>
                                <h3 className="font-display text-ivory mt-auto pt-16 text-3xl leading-tight">{s.title}</h3>
                                <p className="text-ivory/60 mt-4 text-sm leading-relaxed">{s.excerpt}</p>
                                {s.highlights && s.highlights.length > 0 && (
                                    <ul className="mt-6 flex flex-wrap gap-2">
                                        {s.highlights.slice(0, 3).map((h) => (
                                            <li key={h} className="border-ivory/10 text-cream/75 rounded-full border px-3 py-1 text-[11px]">
                                                {h}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                                <span className="text-copper mt-8 inline-flex items-center gap-2 text-sm font-semibold">
                                    {t('learn_more')} <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                                </span>
                            </div>
                        </SpotlightCard>
                    </Link>
                ))}
            </div>
        </section>
    );
}

/* -------------------------------- Pillars -------------------------------- */
export function Pillars() {
    const { site, t } = useSite();
    const pillars = site.pillars ?? [];
    return (
        <section className="bg-ivory py-28 md:py-36">
            <div className="mx-auto max-w-7xl px-6">
                <SectionHeading eyebrow={t('pillars_eyebrow')} title={t('pillars_title')} />
                <div className="mt-16 grid gap-5 md:grid-cols-6">
                    {pillars.map((p, i) => (
                        <AnimatedContent
                            key={i}
                            distance={60}
                            delay={i * 0.08}
                            className={cn(i === 0 ? 'md:col-span-4 md:row-span-2' : i === 3 ? 'md:col-span-6' : 'md:col-span-2')}
                        >
                            <SpotlightCard
                                theme="light"
                                spotlightColor="rgba(184, 115, 51, 0.22)"
                                className={cn('!border-navy/10 !h-full !rounded-[1.75rem] !p-0', i === 0 ? '!bg-cream/70' : '!bg-white')}
                            >
                                <div
                                    className={cn(
                                        'flex h-full flex-col p-8 md:p-10',
                                        i === 0 && 'min-h-[380px] justify-between',
                                        i === 3 && 'md:flex-row md:items-center md:justify-between md:gap-10',
                                    )}
                                >
                                    {i === 0 ? (
                                        <div className="font-display text-gradient-copper text-[7rem] leading-none font-bold md:text-[10rem]">4K</div>
                                    ) : (
                                        <span className="font-display text-copper text-sm">{String(i + 1).padStart(2, '0')}</span>
                                    )}
                                    <div className={cn(i !== 0 && 'mt-10', i === 3 && 'md:mt-0 md:max-w-xl')}>
                                        <h3 className="font-display text-navy text-2xl md:text-3xl">{p.title}</h3>
                                        <p className="text-navy/65 mt-3 leading-relaxed">{p.text}</p>
                                    </div>
                                </div>
                            </SpotlightCard>
                        </AnimatedContent>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* -------------------------------- Journey -------------------------------- */
export function Journey() {
    const { site, t } = useSite();
    const ref = useRef<HTMLElement>(null);
    useGSAP(
        () => {
            gsap.fromTo(
                '.journey-line',
                { scaleY: 0 },
                { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.journey-list', start: 'top 70%', end: 'bottom 60%', scrub: true } },
            );
            gsap.utils.toArray<HTMLElement>('.journey-step').forEach((step) => {
                gsap.from(step, { autoAlpha: 0.15, y: 40, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: step, start: 'top 75%' } });
                gsap.to(step.querySelector('.journey-dot'), {
                    backgroundColor: '#B87333',
                    scale: 1.2,
                    scrollTrigger: { trigger: step, start: 'top 65%', toggleActions: 'play none none reverse' },
                });
            });
        },
        { scope: ref },
    );
    return (
        <section ref={ref} id="journey" className="bg-cream/40 py-28 md:py-36">
            <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-12">
                <div className="lg:col-span-5">
                    <div className="lg:sticky lg:top-32">
                        <SectionHeading eyebrow={t('journey_eyebrow')} title={t('journey_title')} />
                    </div>
                </div>
                <ol className="journey-list relative lg:col-span-7">
                    <span className="bg-navy/10 absolute start-[22px] top-2 bottom-2 w-px" />
                    <span className="journey-line bg-copper absolute start-[22px] top-2 bottom-2 w-px origin-top" />
                    {(site.journey ?? []).map((s, i) => (
                        <li key={i} className="journey-step relative flex gap-8 pb-16 last:pb-0">
                            <span className="journey-dot border-copper/50 bg-ivory text-navy relative z-10 grid size-11 shrink-0 place-items-center rounded-full border text-sm font-semibold transition-colors">
                                {i + 1}
                            </span>
                            <div className="pt-1">
                                <h3 className="font-display text-navy text-3xl md:text-4xl">{s.title}</h3>
                                <p className="text-navy/65 mt-3 max-w-lg text-lg leading-relaxed">{s.text}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

/* ------------------------------ Testimonials ----------------------------- */
export function Testimonials({ items, more = false }: { items: Props['testimonials']; more?: boolean }) {
    const { t, base } = useSite();
    if (!items.length) return null;
    return (
        <section className="grain bg-navy text-ivory relative overflow-hidden py-28 md:py-36">
            <div className="mx-auto max-w-7xl px-6">
                <SectionHeading eyebrow={t('testimonials_eyebrow')} title={t('testimonials_title')} light align="center" />
                <div className="mt-16 grid gap-6 md:grid-cols-3">
                    {items.map((x, i) => (
                        <AnimatedContent key={x.id} distance={70} delay={i * 0.12} scale={0.96}>
                            <figure className="border-ivory/10 from-ivory/[0.06] flex h-full flex-col rounded-[1.75rem] border bg-gradient-to-b to-transparent p-8">
                                <div className="text-copper flex gap-1">
                                    {Array.from({ length: x.rating }).map((_, k) => (
                                        <Star key={k} className="size-4 fill-current" />
                                    ))}
                                </div>
                                <blockquote className="font-display text-ivory/90 mt-6 flex-1 text-xl leading-relaxed font-bold">
                                    “{x.quote}”
                                </blockquote>
                                <figcaption className="border-ivory/10 mt-8 flex items-center gap-4 border-t pt-6">
                                    <span className="bg-copper/20 text-cream grid size-11 place-items-center rounded-full font-semibold">
                                        {x.name.charAt(0)}
                                    </span>
                                    <span>
                                        <span className="block font-semibold">{x.name}</span>
                                        <span className="text-ivory/55 block text-xs">{x.procedure}</span>
                                    </span>
                                </figcaption>
                            </figure>
                        </AnimatedContent>
                    ))}
                </div>
                <p className="text-ivory/40 mt-10 text-center text-xs">{t('testimonials_note')}</p>
                {more && (
                    <div className="mt-8 flex justify-center">
                        <MoreLink href={`${base}/testimonials`} label={t('all_stories')} light />
                    </div>
                )}
            </div>
        </section>
    );
}

/* -------------------------------- Gallery -------------------------------- */
export function Gallery({ items, more = false }: { items: Props['gallery']; more?: boolean }) {
    const { t, base } = useSite();
    const ref = useRef<HTMLElement>(null);
    useGSAP(
        () => {
            gsap.utils.toArray<HTMLElement>('.gal-img').forEach((img, i) => {
                gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: img.parentElement, scrub: true } });
                gsap.from(img.parentElement, {
                    clipPath: 'inset(15% 15% 15% 15% round 2rem)',
                    duration: 1.4,
                    ease: 'expo.out',
                    delay: (i % 3) * 0.08,
                    scrollTrigger: { trigger: img.parentElement, start: 'top 85%' },
                });
            });
        },
        { scope: ref, dependencies: [items.length] },
    );
    if (!items.length) return null;
    return (
        <section ref={ref} className="bg-ivory py-28">
            <div className="mx-auto max-w-7xl px-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <Eyebrow>{t('gallery_eyebrow')}</Eyebrow>
                    {more && <MoreLink href={`${base}/gallery`} label={t('view_gallery')} />}
                </div>
                <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
                    {items.map((g) => (
                        <figure key={g.id} className="relative mb-5 break-inside-avoid overflow-hidden rounded-[1.5rem]">
                            <img src={g.image} alt={g.title ?? ''} loading="lazy" className="gal-img w-full scale-110 object-cover" />
                            {g.title && (
                                <figcaption className="from-navy-950/80 text-ivory absolute inset-x-0 bottom-0 bg-gradient-to-t to-transparent p-5 text-sm">
                                    {g.title}
                                </figcaption>
                            )}
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* -------------------------------- Clinics -------------------------------- */
export function Clinics({ clinics, more = false }: { clinics: ClinicItem[]; more?: boolean }) {
    const { t, base } = useSite();
    return (
        <section id="clinics" className="bg-ivory py-28 md:py-36">
            <div className="mx-auto max-w-7xl px-6">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <SectionHeading eyebrow={t('clinics_eyebrow')} title={t('clinics_title')} />
                    {more && <MoreLink href={`${base}/clinics`} label={t('clinic_details')} />}
                </div>
                <div className="mt-16 grid gap-5 lg:grid-cols-3">
                    {clinics.map((c, i) => (
                        <AnimatedContent key={c.id} distance={50} delay={i * 0.1}>
                            <article className="group border-navy/10 hover:border-copper/40 relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border bg-white p-8 transition-all duration-700 hover:-translate-y-1 hover:shadow-[0_30px_80px_-30px_rgba(0,31,91,0.35)]">
                                <div className="bg-cream/60 absolute -end-16 -top-16 size-40 rounded-full transition-transform duration-700 group-hover:scale-150" />
                                <span className="font-display text-copper relative text-sm">{String(i + 1).padStart(2, '0')}</span>
                                <h3 className="font-display text-navy relative mt-8 text-3xl">{c.name}</h3>
                                <p className="text-navy/65 relative mt-4 flex gap-3 leading-relaxed">
                                    <MapPin className="text-copper mt-1 size-4 shrink-0" /> {c.address}
                                </p>
                                {c.hours && <p className="text-navy/50 relative mt-3 text-sm">{c.hours}</p>}
                                <div className="relative mt-auto flex gap-3 pt-10">
                                    {c.phone && (
                                        <a
                                            href={`tel:${c.phone}`}
                                            className="bg-navy text-ivory hover:bg-steel inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition"
                                        >
                                            <Phone className="size-4" /> <span dir="ltr">{c.phone}</span>
                                        </a>
                                    )}
                                    {c.map_url && (
                                        <a
                                            href={c.map_url}
                                            target="_blank"
                                            rel="noopener"
                                            className="border-navy/15 text-navy hover:border-copper inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold transition"
                                        >
                                            {t('directions')} <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                                        </a>
                                    )}
                                </div>
                            </article>
                        </AnimatedContent>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ---------------------------------- FAQ ---------------------------------- */
export function Faq({ faqs, more = false }: { faqs: Props['faqs']; more?: boolean }) {
    const { t, base } = useSite();
    const [open, setOpen] = useState<number | null>(faqs[0]?.id ?? null);
    return (
        <section id="faq" className="bg-cream/40 py-28 md:py-36">
            <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12">
                <div className="lg:col-span-4">
                    <SectionHeading eyebrow={t('faq_eyebrow')} title={t('faq_title')} />
                    {more && <MoreLink href={`${base}/faq`} label={t('all_questions')} className="mt-10" />}
                </div>
                <div className="lg:col-span-8">
                    {faqs.map((f) => {
                        const isOpen = open === f.id;
                        return (
                            <div key={f.id} className="border-navy/15 border-b">
                                <button
                                    onClick={() => setOpen(isOpen ? null : f.id)}
                                    className="flex w-full items-center justify-between gap-6 py-7 text-start"
                                    aria-expanded={isOpen}
                                >
                                    <span className="font-display text-navy text-xl md:text-2xl">{f.question}</span>
                                    <span
                                        className={cn(
                                            'grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-500',
                                            isOpen ? 'border-copper bg-copper text-ivory rotate-45' : 'border-navy/20 text-navy',
                                        )}
                                    >
                                        <Plus className="size-4" />
                                    </span>
                                </button>
                                <div
                                    className={cn(
                                        'grid transition-all duration-500 ease-[var(--ease-luxe)]',
                                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                                    )}
                                >
                                    <div className="overflow-hidden">
                                        <p className="text-navy/65 max-w-2xl pb-8 text-lg leading-relaxed">{f.answer}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

/* -------------------------------- Booking -------------------------------- */
export function Booking({ clinics, services }: { clinics: ClinicItem[]; services: ServiceCard[] }) {
    const { site, t } = useSite();
    return (
        <section id="booking" className="grain bg-navy-950 text-ivory relative overflow-hidden py-28 md:py-36">
            <div className="bg-copper/20 pointer-events-none absolute end-[-10%] -top-40 size-[600px] rounded-full blur-[140px]" />
            <div className="bg-steel/40 pointer-events-none absolute start-[-10%] -bottom-40 size-[500px] rounded-full blur-[140px]" />
            <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12">
                <div className="lg:col-span-5">
                    <SectionHeading eyebrow={t('booking_eyebrow')} title={t('booking_title')} lead={t('booking_lead')} light />
                    <div className="mt-12 space-y-4">
                        <a
                            href={`tel:${site.contact.phone}`}
                            className="border-ivory/10 hover:border-copper/50 flex items-center gap-4 rounded-2xl border p-5 transition"
                        >
                            <span className="bg-copper/15 grid size-12 place-items-center rounded-full">
                                <Phone className="text-copper size-5" />
                            </span>
                            <span>
                                <span className="text-ivory/50 block text-xs tracking-[0.2em] uppercase">{t('call')}</span>
                                <span className="font-display block text-2xl" dir="ltr">
                                    {site.contact.phone}
                                </span>
                            </span>
                        </a>
                        <p className="text-ivory/45 text-xs">{site.contact.emergency_note}</p>
                    </div>
                </div>
                <div className="lg:col-span-7">
                    <BookingForm clinics={clinics} services={services} />
                </div>
            </div>
        </section>
    );
}

/* -------------------------------- Journal -------------------------------- */
export function PostGrid({ posts }: { posts: PostCard[] }) {
    const { base } = useSite();
    return (
        <div className="grid gap-6 md:grid-cols-3">
            {posts.map((p, i) => (
                <AnimatedContent key={p.id} distance={50} delay={i * 0.08}>
                    <Link href={`${base}/journal/${p.slug}`} className="group block">
                        <div className="from-navy to-steel relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-gradient-to-br">
                            {p.cover ? (
                                <img
                                    src={p.cover}
                                    alt={p.title}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-luxe)] group-hover:scale-105"
                                />
                            ) : (
                                <div className="grain flex h-full items-end p-6">
                                    <span className="font-display text-ivory/15 text-6xl font-bold">{String(i + 1).padStart(2, '0')}</span>
                                </div>
                            )}
                        </div>
                        <div className="text-navy/50 mt-5 flex items-center gap-3 text-xs">
                            {p.category && <span className="bg-cream text-navy rounded-full px-3 py-1">{p.category}</span>}
                            {p.date && <time>{p.date}</time>}
                        </div>
                        <h3 className="font-display text-navy group-hover:text-copper mt-3 text-2xl leading-snug transition">{p.title}</h3>
                        <p className="text-navy/60 mt-2 line-clamp-2">{p.excerpt}</p>
                    </Link>
                </AnimatedContent>
            ))}
        </div>
    );
}

export function Journal({ posts }: { posts: PostCard[] }) {
    const { t, base } = useSite();
    if (!posts.length) return null;
    return (
        <section className="bg-ivory py-28 md:py-36">
            <div className="mx-auto max-w-7xl px-6">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <SectionHeading eyebrow={t('journal_eyebrow')} title={t('journal_title')} />
                    <Link
                        href={`${base}/journal`}
                        className="border-navy/15 text-navy hover:border-copper inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold"
                    >
                        <ShinyText text={t('all_articles')} color="#001F5B" shineColor="#B87333" speed={3} />{' '}
                        <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                    </Link>
                </div>
                <div className="mt-14">
                    <PostGrid posts={posts} />
                </div>
            </div>
        </section>
    );
}

/* ------------------------------- CTA band -------------------------------- */
export function CtaBand() {
    const { site, t, base } = useSite();
    return (
        <section className="grain bg-navy-950 text-ivory relative overflow-hidden py-28 md:py-36">
            <div className="bg-copper/25 pointer-events-none absolute end-[-10%] -top-40 size-[600px] rounded-full blur-[140px]" />
            <div className="bg-steel/40 pointer-events-none absolute start-[-10%] -bottom-40 size-[500px] rounded-full blur-[140px]" />
            <div className="relative mx-auto max-w-5xl px-6 text-center">
                <Eyebrow light className="justify-center">
                    {t('booking_eyebrow')}
                </Eyebrow>
                <BlurText
                    text={t('booking_title')}
                    animateBy="words"
                    delay={70}
                    className="font-display mt-6 justify-center text-5xl leading-[1.05] font-bold tracking-[-0.03em] md:text-7xl"
                />
                <p className="text-ivory/65 mx-auto mt-6 max-w-xl text-lg">{t('booking_lead')}</p>
                <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
                    <Magnet padding={60} magnetStrength={5}>
                        <Link
                            href={`${base}/book`}
                            className="bg-copper text-ivory shadow-copper/30 hover:bg-copper-light inline-flex items-center gap-3 rounded-full px-8 py-4 text-base font-bold shadow-2xl transition"
                        >
                            {t('book_now')} <ArrowUpRight className="size-5 rtl:-scale-x-100" />
                        </Link>
                    </Magnet>
                    <a
                        href={`tel:${site.contact.phone}`}
                        className="border-ivory/20 hover:border-cream inline-flex items-center gap-3 rounded-full border px-7 py-4 font-bold transition"
                    >
                        <Phone className="text-copper size-4" /> <span dir="ltr">{site.contact.phone}</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
