import BlurText from '@/components/reactbits/BlurText';
import { cn } from '@/lib/utils';

export function Eyebrow({ children, light = false, className }: { children: React.ReactNode; light?: boolean; className?: string }) {
    return (
        <div
            className={cn(
                'flex items-center gap-3 text-[11px] font-semibold tracking-[0.32em] uppercase',
                light ? 'text-cream/80' : 'text-copper',
                className,
            )}
        >
            <span className="h-px w-8 bg-current opacity-70" />
            {children}
        </div>
    );
}

export default function SectionHeading({
    eyebrow,
    title,
    lead,
    light = false,
    align = 'start',
    className,
}: {
    eyebrow: string;
    title: string;
    lead?: string;
    light?: boolean;
    align?: 'start' | 'center';
    className?: string;
}) {
    return (
        <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center [&>div:first-child]:justify-center', className)}>
            <Eyebrow light={light}>{eyebrow}</Eyebrow>
            <BlurText
                key={title}
                text={title}
                animateBy="words"
                direction="bottom"
                delay={70}
                className={cn(
                    'font-display mt-5 text-4xl leading-[1.08] font-light tracking-[-0.02em] md:text-6xl',
                    align === 'center' && 'justify-center',
                    light ? 'text-ivory' : 'text-navy',
                )}
            />
            {lead && <p className={cn('mt-6 text-base leading-relaxed md:text-lg', light ? 'text-ivory/70' : 'text-navy/65')}>{lead}</p>}
        </div>
    );
}
