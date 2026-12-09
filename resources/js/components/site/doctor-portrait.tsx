import { cn } from '@/lib/utils';

/** Doctor photo in an arched frame; falls back to an elegant monogram until a photo is uploaded in the CMS. */
export default function DoctorPortrait({ src, name, className }: { src: string | null; name: string; className?: string }) {
    return (
        <div
            className={cn(
                'from-steel to-navy-950 relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-gradient-to-b',
                className,
            )}
        >
            {src ? (
                <img src={src} alt={name} className="h-full w-full object-cover object-top" loading="eager" />
            ) : (
                <div className="grain relative flex h-full w-full flex-col items-center justify-center">
                    <svg viewBox="0 0 200 200" className="w-1/2 opacity-90" aria-hidden>
                        <defs>
                            <linearGradient id="cu" x1="0" x2="1" y1="0" y2="1">
                                <stop offset="0" stopColor="#F5DEB3" />
                                <stop offset=".5" stopColor="#B87333" />
                                <stop offset="1" stopColor="#8B4513" />
                            </linearGradient>
                        </defs>
                        <circle cx="100" cy="100" r="92" fill="none" stroke="url(#cu)" strokeWidth="1" />
                        <circle cx="100" cy="100" r="80" fill="none" stroke="url(#cu)" strokeWidth=".5" strokeDasharray="2 6" />
                        <path
                            d="M58 138V62l42 46 42-46v76"
                            fill="none"
                            stroke="url(#cu)"
                            strokeWidth="5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    <span className="font-display text-cream/70 mt-6 text-sm tracking-[0.4em] uppercase">{name}</span>
                </div>
            )}
            <div className="ring-copper/40 pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset" />
        </div>
    );
}
