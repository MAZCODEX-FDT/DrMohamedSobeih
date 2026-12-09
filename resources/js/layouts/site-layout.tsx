import Magnet from '@/components/reactbits/Magnet';
import SmoothScroll from '@/components/site/smooth-scroll';
import { makeT, type Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import type { SitePageProps } from '@/types/site';
import { useGSAP } from '@gsap/react';
import { Head, Link, usePage } from '@inertiajs/react';
import { gsap } from 'gsap';
import { useLenis } from 'lenis/react';
import { ArrowUpRight, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

export function useSite() {
    const { props } = usePage<SitePageProps>();
    const locale = props.locale as Locale;
    return { ...props, locale, t: makeT(locale), dir: locale === 'ar' ? 'rtl' : 'ltr', base: `/${locale}` };
}

function WhatsAppIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
            <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.91-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.32l-.35-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44a9.38 9.38 0 0 1 6.68 2.77 9.38 9.38 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.45 9.44m8.04-17.49A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.7l6.1-1.6a11.33 11.33 0 0 0 5.37 1.37h.01c6.26 0 11.36-5.1 11.36-11.36 0-3.03-1.18-5.89-3.33-8.03" />
        </svg>
    );
}
export { WhatsAppIcon };

/** The uploaded Sobeih logo when there is one, otherwise the built-in monogram. */
/**
 * The Sobeih logo, painted in the current text colour (the file is used as a mask),
 * so one white-on-transparent PNG works in ivory, cream or copper.
 */
export function Logo({ className }: { className?: string }) {
    const { site } = useSite();
    if (!site.doctor.logo) return <Monogram className={cn('text-copper', className, 'aspect-square w-auto')} />;
    const mask = `url("${site.doctor.logo}") center / contain no-repeat`;
    return (
        <span
            role="img"
            aria-label={site.doctor.name}
            className={cn('inline-block aspect-[821/231] bg-current', className)}
            style={{ mask, WebkitMask: mask }}
        />
    );
}

function Monogram({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden>
            <circle cx="24" cy="24" r="22.5" fill="none" stroke="currentColor" strokeOpacity=".45" />
            <path d="M13 33V15l11 12 11-12v18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function Nav() {
    const { t, locale, base } = useSite();
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const lenis = useLenis(({ scroll, direction }) => {
        setScrolled(scroll > 40);
        setHidden(scroll > 400 && direction === 1 && !open);
    });

    useEffect(() => {
        if (open) lenis?.stop();
        else lenis?.start();
    }, [open, lenis]);

    // Every page, in the order a patient would look for them.
    const links = [
        { href: base, label: t('nav_home') },
        { href: `${base}/about`, label: t('nav_about') },
        { href: `${base}/services`, label: t('nav_services') },
        { href: `${base}/patient-guide`, label: t('nav_guide') },
        { href: `${base}/bmi-calculator`, label: t('nav_bmi') },
        { href: `${base}/testimonials`, label: t('nav_stories') },
        { href: `${base}/clinics`, label: t('nav_clinics') },
        { href: `${base}/faq`, label: t('nav_faq') },
        { href: `${base}/journal`, label: t('nav_journal') },
    ];
    const mobileLinks = links;

    const { url } = usePage();
    const path = url.split(/[?#]/)[0];
    const isActive = (href: string) => (href === base ? path === base : path === href || path.startsWith(`${href}/`));
    const switchHref = url.replace(/^\/(ar|en)/, `/${locale === 'ar' ? 'en' : 'ar'}`);

    return (
        <>
            <header
                className={cn('fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[var(--ease-luxe)]', hidden && '-translate-y-full')}
            >
                <div
                    className={cn(
                        'mx-auto mt-3 flex max-w-[84rem] items-center justify-between gap-4 rounded-full px-4 py-2.5 transition-all duration-500 md:px-6',
                        scrolled ? 'glass-nav shadow-navy/30 mx-3 shadow-2xl md:mx-auto' : 'bg-transparent',
                    )}
                >
                    <Link href={base} className="text-cream flex items-center gap-3">
                        <Logo className="text-ivory h-10 md:h-12" />
                    </Link>
                    <nav className="hidden items-center gap-4 xl:flex 2xl:gap-6">
                        {links.map((l) => (
                            <Link
                                key={l.href}
                                href={l.href}
                                className={cn(
                                    'group relative text-[12.5px] font-bold whitespace-nowrap transition 2xl:text-[13px]',
                                    isActive(l.href) ? 'text-cream' : 'text-ivory/75 hover:text-ivory',
                                )}
                            >
                                {l.label}
                                <span
                                    className={cn(
                                        'bg-copper absolute -bottom-1 h-0.5 transition-all duration-500 group-hover:w-full ltr:left-0 rtl:right-0',
                                        isActive(l.href) ? 'w-full' : 'w-0',
                                    )}
                                />
                            </Link>
                        ))}
                    </nav>
                    <div className="flex items-center gap-2">
                        <a
                            href={switchHref}
                            className="border-ivory/15 text-ivory/80 hover:border-copper hover:text-ivory hidden rounded-full border px-3.5 py-2 text-xs font-semibold transition sm:block"
                        >
                            {t('lang_switch')}
                        </a>
                        <div className="hidden sm:block">
                            <Magnet padding={40} magnetStrength={4}>
                                <Link
                                    href={`${base}/book`}
                                    className="bg-copper text-ivory shadow-copper/30 hover:bg-copper-light inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold whitespace-nowrap shadow-lg transition"
                                >
                                    {t('book')}
                                    <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                                </Link>
                            </Magnet>
                        </div>
                        <button
                            onClick={() => setOpen(true)}
                            className="border-ivory/20 text-ivory grid size-10 place-items-center rounded-full border xl:hidden"
                            aria-label="Menu"
                        >
                            <Menu className="size-5" />
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile menu */}
            <div
                className={cn(
                    'bg-navy-950/98 fixed inset-0 z-[60] overflow-y-auto backdrop-blur-xl transition-all duration-500 xl:hidden',
                    open ? 'visible opacity-100' : 'invisible opacity-0',
                )}
            >
                <div className="flex items-center justify-between p-5">
                    <Logo className="text-ivory h-10" />
                    <button
                        onClick={() => setOpen(false)}
                        className="border-ivory/20 text-ivory grid size-11 place-items-center rounded-full border"
                        aria-label="Close"
                    >
                        <X className="size-5" />
                    </button>
                </div>
                <nav className="flex flex-col gap-1 px-8 pt-2 pb-10" data-lenis-prevent>
                    {mobileLinks.map((l, i) => (
                        <Link
                            key={l.href}
                            href={l.href}
                            onClick={() => setOpen(false)}
                            style={{ transitionDelay: open ? `${120 + i * 45}ms` : '0ms' }}
                            className={cn(
                                'font-display border-ivory/10 flex items-center justify-between border-b py-3.5 text-2xl transition-all duration-700 sm:text-3xl',
                                isActive(l.href) ? 'text-copper' : 'text-ivory',
                                open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
                            )}
                        >
                            {l.label}
                            <ArrowUpRight className="size-5 opacity-40 rtl:-scale-x-100" />
                        </Link>
                    ))}
                    <div className="mt-8 flex gap-3">
                        <Link
                            href={`${base}/book`}
                            onClick={() => setOpen(false)}
                            className="bg-copper text-ivory flex-1 rounded-full py-4 text-center font-bold"
                        >
                            {t('book_now')}
                        </Link>
                        <a href={switchHref} className="border-ivory/20 text-ivory rounded-full border px-6 py-4 font-semibold">
                            {t('lang_switch')}
                        </a>
                    </div>
                </nav>
            </div>
        </>
    );
}

function Footer() {
    const { site, t, base, footerPages } = useSite();
    const year = new Date().getFullYear();
    const socials = Object.entries(site.social ?? {}).filter(([, v]) => v);
    const columns = [
        {
            title: t('menu_practice'),
            links: [
                { href: `${base}/about`, label: t('nav_about') },
                { href: `${base}/services`, label: t('nav_services') },
                { href: `${base}/clinics`, label: t('nav_clinics') },
                { href: `${base}/testimonials`, label: t('nav_stories') },
            ],
        },
        {
            title: t('menu_patients'),
            links: [
                { href: `${base}/book`, label: t('nav_book') },
                { href: `${base}/patient-guide`, label: t('nav_guide') },
                { href: `${base}/bmi-calculator`, label: t('nav_bmi') },
                { href: `${base}/faq`, label: t('nav_faq') },
                { href: `${base}/journal`, label: t('nav_journal') },
            ],
        },
        {
            title: t('menu_legal'),
            links: (footerPages ?? []).map((p) => ({ href: `${base}/p/${p.slug}`, label: p.title })),
        },
    ].filter((c) => c.links.length);
    return (
        <footer className="grain bg-navy-950 text-ivory relative overflow-hidden pt-24 pb-28 md:pb-10">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid gap-14 md:grid-cols-12">
                    <div className="md:col-span-5">
                        <Logo className="text-ivory h-20 md:h-24" />
                        <p className="font-display mt-6 text-3xl leading-tight font-bold">{t('footer_tag')}</p>
                        <p className="text-ivory/55 mt-4 max-w-sm text-sm">{site.doctor.title}</p>
                    </div>
                    <div className="md:col-span-3">
                        <h4 className="text-copper text-[11px] tracking-[0.3em] uppercase">{t('contact')}</h4>
                        <ul className="text-ivory/75 mt-5 space-y-3 text-sm">
                            <li>
                                <a href={`tel:${site.contact.phone}`} className="hover:text-ivory flex items-center gap-3">
                                    <Phone className="text-copper size-4" /> <span dir="ltr">{site.contact.phone}</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={`https://wa.me/${site.contact.whatsapp}`}
                                    target="_blank"
                                    rel="noopener"
                                    className="hover:text-ivory flex items-center gap-3"
                                >
                                    <WhatsAppIcon className="text-copper size-4" /> WhatsApp
                                </a>
                            </li>
                            {site.contact.email && (
                                <li>
                                    <a href={`mailto:${site.contact.email}`} className="hover:text-ivory flex items-center gap-3 break-all">
                                        <Mail className="text-copper size-4 shrink-0" /> {site.contact.email}
                                    </a>
                                </li>
                            )}
                        </ul>
                    </div>
                    <div className="md:col-span-4">
                        <h4 className="text-copper text-[11px] tracking-[0.3em] uppercase">{t('nav_clinics')}</h4>
                        <ul className="text-ivory/75 mt-5 space-y-3 text-sm">
                            <li className="flex items-center gap-3">
                                <MapPin className="text-copper size-4" /> {t('clinics_title')}
                            </li>
                            <li>
                                <Link href={`${base}/clinics`} className="text-cream decoration-copper/50 underline underline-offset-4">
                                    {t('clinic_details')}
                                </Link>
                            </li>
                        </ul>
                        {socials.length > 0 && (
                            <div className="mt-6 flex flex-wrap gap-2">
                                {socials.map(([k, v]) => (
                                    <a
                                        key={k}
                                        href={v}
                                        target="_blank"
                                        rel="noopener"
                                        className="border-ivory/15 text-ivory/70 hover:border-copper hover:text-ivory rounded-full border px-3 py-1.5 text-xs capitalize"
                                    >
                                        {k}
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
                <div className="border-ivory/10 mt-16 grid gap-10 border-t pt-12 sm:grid-cols-3">
                    {columns.map((col) => (
                        <div key={col.title}>
                            <h4 className="text-copper text-[11px] tracking-[0.3em] uppercase">{col.title}</h4>
                            <ul className="mt-5 space-y-3 text-sm">
                                {col.links.map((l) => (
                                    <li key={l.href}>
                                        <Link href={l.href} className="text-ivory/70 hover:text-cream font-semibold transition">
                                            {l.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="font-display text-ivory/[0.06] pointer-events-none mt-16 text-[8vw] leading-none font-bold tracking-tight whitespace-nowrap select-none md:text-[6.2vw]">
                    {site.doctor.short_name}
                </div>
                <div className="hairline mt-6" />
                <div className="text-ivory/45 mt-6 flex flex-col justify-between gap-3 text-xs md:flex-row">
                    <span>
                        © {year} {site.doctor.name}. {t('rights')}
                    </span>
                    <span>{t('medical_notice')}</span>
                </div>
            </div>
        </footer>
    );
}

/** Sticky call / book bar for phones. */
function MobileBar() {
    const { site, t, base } = useSite();
    const { url } = usePage();
    if (url.split('?')[0] === `${base}/book`) return null;
    return (
        <div className="glass-nav fixed inset-x-3 bottom-3 z-40 flex gap-2 rounded-full p-1.5 shadow-2xl md:hidden">
            <a
                href={`tel:${site.contact.phone}`}
                className="border-ivory/15 text-ivory grid size-12 shrink-0 place-items-center rounded-full border"
                aria-label={t('call')}
            >
                <Phone className="size-5" />
            </a>
            <a
                href={`https://wa.me/${site.contact.whatsapp}`}
                target="_blank"
                rel="noopener"
                className="grid size-12 shrink-0 place-items-center rounded-full bg-[#25D366] text-white"
                aria-label={t('chat_whatsapp')}
            >
                <WhatsAppIcon className="size-6" />
            </a>
            <Link href={`${base}/book`} className="bg-copper text-ivory flex flex-1 items-center justify-center gap-2 rounded-full font-bold">
                {t('book_now')} <ArrowUpRight className="size-4 rtl:-scale-x-100" />
            </Link>
        </div>
    );
}

function Intro() {
    const ref = useRef<HTMLDivElement>(null);
    const [done, setDone] = useState(() => typeof sessionStorage !== 'undefined' && sessionStorage.getItem('intro') === '1');

    useGSAP(
        () => {
            if (done || !ref.current) return;
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const tl = gsap.timeline({
                onComplete: () => {
                    sessionStorage.setItem('intro', '1');
                    setDone(true);
                },
            });
            if (reduce) {
                tl.to(ref.current, { autoAlpha: 0, duration: 0.3 });
                return;
            }
            tl.from('.intro-line', { scaleX: 0, duration: 0.9, ease: 'expo.inOut' })
                .from('.intro-name', { yPercent: 110, duration: 0.9, ease: 'expo.out' }, '-=0.3')
                .to('.intro-name, .intro-line', { autoAlpha: 0, duration: 0.4, delay: 0.35 })
                .to(ref.current, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, '-=0.1');
        },
        { scope: ref },
    );

    if (done) return null;
    return (
        <div ref={ref} className="bg-navy-950 fixed inset-0 z-[100] grid place-items-center" style={{ clipPath: 'inset(0 0 0% 0)' }}>
            <div className="text-center">
                <div className="overflow-hidden">
                    <div className="intro-name text-ivory">
                        <Logo className="h-20 md:h-32" />
                    </div>
                </div>
                <div className="intro-line via-copper mx-auto mt-5 h-px w-48 origin-center bg-gradient-to-r from-transparent to-transparent" />
            </div>
        </div>
    );
}

export default function SiteLayout({ children, title, isHome = false }: { children: ReactNode; title?: string; isHome?: boolean }) {
    const { site, t, locale, dir, metaTitle } = useSite() as ReturnType<typeof useSite> & { metaTitle?: string };

    useEffect(() => {
        document.documentElement.lang = locale;
        document.documentElement.dir = dir;
        document.body.classList.add('site');
    }, [locale, dir]);

    return (
        <SmoothScroll>
            <Head title={title ?? (metaTitle as string)} />
            {isHome && <Intro />}
            <Nav />
            <main>{children}</main>
            <Footer />
            <MobileBar />
            <a
                href={`https://wa.me/${site.contact.whatsapp}`}
                target="_blank"
                rel="noopener"
                aria-label={t('chat_whatsapp')}
                className="group fixed bottom-5 z-40 hidden items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-xl shadow-black/20 transition hover:scale-105 md:flex ltr:right-5 rtl:left-5"
            >
                <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20" />
                <WhatsAppIcon className="relative size-6" />
            </a>
        </SmoothScroll>
    );
}
