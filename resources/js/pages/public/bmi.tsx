import PageHero from '@/components/site/page-hero';
import { CtaBand, MoreLink } from '@/components/site/sections';
import SiteLayout, { useSite } from '@/layouts/site-layout';
import type { DictKey } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import type { ServiceCard } from '@/types/site';
import { gsap } from 'gsap';
import { useEffect, useRef, useState } from 'react';

const BANDS: { max: number; key: DictKey; color: string }[] = [
    { max: 18.5, key: 'bmi_under', color: '#2C4A7C' },
    { max: 25, key: 'bmi_normal', color: '#3f8f6b' },
    { max: 30, key: 'bmi_over', color: '#F5DEB3' },
    { max: 35, key: 'bmi_ob1', color: '#B87333' },
    { max: 40, key: 'bmi_ob2', color: '#8B4513' },
    { max: Infinity, key: 'bmi_ob3', color: '#5a2a0c' },
];
const MIN = 15;
const MAX = 50;

function Slider({
    label,
    unit,
    value,
    min,
    max,
    onChange,
}: {
    label: string;
    unit: string;
    value: number;
    min: number;
    max: number;
    onChange: (v: number) => void;
}) {
    return (
        <label className="block">
            <span className="flex items-end justify-between">
                <span className="text-navy/60 text-xs font-bold tracking-[0.2em] uppercase">{label}</span>
                <span className="font-display text-navy text-4xl font-bold" dir="ltr">
                    {value}
                    <span className="text-copper ms-1 text-lg">{unit}</span>
                </span>
            </span>
            <input
                type="range"
                min={min}
                max={max}
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                className="accent-copper mt-4 w-full cursor-pointer"
                dir="ltr"
            />
        </label>
    );
}

function Calculator({ bariatric }: { bariatric: ServiceCard | null }) {
    const { t, base } = useSite();
    const [h, setH] = useState(170);
    const [w, setW] = useState(95);
    const bmi = w / (h / 100) ** 2;
    const band = BANDS.find((b) => bmi < b.max)!;
    const pct = Math.min(1, Math.max(0, (bmi - MIN) / (MAX - MIN)));
    const numRef = useRef<HTMLSpanElement>(null);
    const shown = useRef({ v: bmi });

    useEffect(() => {
        const tween = gsap.to(shown.current, {
            v: bmi,
            duration: 0.6,
            ease: 'expo.out',
            onUpdate: () => {
                if (numRef.current) numRef.current.textContent = shown.current.v.toFixed(1);
            },
        });
        return () => {
            tween.kill();
        };
    }, [bmi]);

    const msg: DictKey = bmi < 30 ? 'bmi_msg_low' : bmi < 35 ? 'bmi_msg_mid' : 'bmi_msg_high';
    // Semicircle gauge
    const R = 120;
    const arc = Math.PI * R;

    return (
        <section className="bg-ivory py-20 md:py-28">
            <div className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-2">
                <div className="border-navy/10 space-y-12 self-start rounded-[2rem] border bg-white p-8 md:p-12">
                    <Slider label={t('height')} unit={t('cm')} value={h} min={130} max={210} onChange={setH} />
                    <Slider label={t('weight')} unit={t('kg')} value={w} min={35} max={250} onChange={setW} />
                    <p className="text-navy/50 text-xs leading-relaxed">{t('bmi_disclaimer')}</p>
                </div>

                <div className="grain bg-navy-950 text-ivory relative overflow-hidden rounded-[2rem] p-8 text-center md:p-12">
                    <div
                        className="pointer-events-none absolute -top-24 left-1/2 size-80 -translate-x-1/2 rounded-full blur-[100px]"
                        style={{ background: band.color, opacity: 0.35 }}
                    />
                    <div className="relative">
                        <span className="text-cream/60 text-xs font-bold tracking-[0.25em] uppercase">{t('your_bmi')}</span>
                        <svg viewBox="0 0 300 170" className="mx-auto mt-6 w-full max-w-sm" style={{ direction: 'ltr' }}>
                            <defs>
                                <linearGradient id="bmi-g" x1="0" x2="1">
                                    <stop offset="0%" stopColor="#2C4A7C" />
                                    <stop offset="30%" stopColor="#3f8f6b" />
                                    <stop offset="50%" stopColor="#F5DEB3" />
                                    <stop offset="75%" stopColor="#B87333" />
                                    <stop offset="100%" stopColor="#8B4513" />
                                </linearGradient>
                            </defs>
                            <path
                                d={`M30,150 A${R},${R} 0 0 1 270,150`}
                                fill="none"
                                stroke="rgba(251,246,236,.08)"
                                strokeWidth="18"
                                strokeLinecap="round"
                            />
                            <path
                                d={`M30,150 A${R},${R} 0 0 1 270,150`}
                                fill="none"
                                stroke="url(#bmi-g)"
                                strokeWidth="18"
                                strokeLinecap="round"
                                strokeDasharray={arc}
                                strokeDashoffset={arc * (1 - pct)}
                                style={{ transition: 'stroke-dashoffset .7s cubic-bezier(.16,1,.3,1)' }}
                            />
                            <g
                                style={{
                                    transform: `rotate(${pct * 180 - 90}deg)`,
                                    transformOrigin: '150px 150px',
                                    transition: 'transform .7s cubic-bezier(.16,1,.3,1)',
                                }}
                            >
                                <line x1="150" y1="150" x2="150" y2="52" stroke="#FBF6EC" strokeWidth="3" strokeLinecap="round" />
                            </g>
                            <circle cx="150" cy="150" r="9" fill="#B87333" />
                        </svg>
                        <div className="font-display -mt-2 text-7xl font-bold md:text-8xl" dir="ltr">
                            <span ref={numRef}>{bmi.toFixed(1)}</span>
                        </div>
                        <div
                            className="mt-3 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold"
                            style={{ background: `${band.color}33`, color: band.color === '#5a2a0c' ? '#e9a56d' : band.color }}
                        >
                            <span className="size-2 rounded-full" style={{ background: band.color }} />
                            {t(band.key)}
                        </div>
                        <p className="text-ivory/70 mx-auto mt-6 max-w-sm leading-relaxed">{t(msg)}</p>
                        <div className={cn('mt-8 flex flex-wrap justify-center gap-3', bmi < 30 && 'hidden')}>
                            {bariatric && <MoreLink href={`${base}/services/${bariatric.slug}`} label={t('bmi_cta')} light />}
                            <MoreLink href={`${base}/book${bariatric ? `?service=${bariatric.id}` : ''}`} label={t('book_now')} light />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-2 md:grid-cols-6 lg:col-span-2">
                    {BANDS.map((b, i) => (
                        <div
                            key={b.key}
                            className={cn(
                                'rounded-2xl border p-4 transition',
                                band.key === b.key ? 'border-copper bg-white shadow-lg' : 'border-navy/10',
                            )}
                        >
                            <span className="block h-1.5 rounded-full" style={{ background: b.color }} />
                            <span className="text-navy mt-3 block text-sm font-bold">{t(b.key)}</span>
                            <span className="text-navy/50 text-xs" dir="ltr">
                                {i === 0 ? `< 18.5` : b.max === Infinity ? '≥ 40' : `${BANDS[i - 1].max} – ${b.max}`}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default function BmiPage({ bariatric }: { bariatric: ServiceCard | null }) {
    const { t } = useSite();
    return (
        <SiteLayout>
            <PageHero eyebrow={t('bmi_eyebrow')} title={t('bmi_title')} lead={t('bmi_lead')} />
            <Calculator bariatric={bariatric} />
            <CtaBand />
        </SiteLayout>
    );
}
