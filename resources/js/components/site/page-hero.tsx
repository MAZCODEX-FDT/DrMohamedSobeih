import BlurText from '@/components/reactbits/BlurText';
import { Eyebrow } from '@/components/site/section-heading';
import type { ReactNode } from 'react';

export default function PageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead?: string | null; children?: ReactNode }) {
    return (
        <section className="grain bg-navy-950 text-ivory relative overflow-hidden pt-40 pb-24 md:pt-48">
            <div className="bg-copper/25 pointer-events-none absolute end-[-10%] -top-32 size-[520px] rounded-full blur-[130px]" />
            <div className="bg-steel/50 pointer-events-none absolute start-[-15%] top-20 size-[420px] rounded-full blur-[120px]" />
            <div className="relative mx-auto max-w-5xl px-6">
                <Eyebrow light>{eyebrow}</Eyebrow>
                <h1 className="mt-6">
                    <BlurText
                        key={title}
                        text={title}
                        animateBy="words"
                        trigger="load"
                        delay={80}
                        className="font-display text-5xl leading-[1.05] font-bold tracking-[-0.02em] md:text-7xl rtl:gap-y-2 rtl:leading-[1.45]"
                    />
                </h1>
                {lead && <p className="text-ivory/70 mt-6 max-w-2xl text-lg leading-relaxed">{lead}</p>}
                {children}
            </div>
        </section>
    );
}
