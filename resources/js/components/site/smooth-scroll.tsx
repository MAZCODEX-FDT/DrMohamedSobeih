import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import 'lenis/dist/lenis.css';
import { ReactLenis, type LenisRef } from 'lenis/react';
import { useEffect, useRef, type ReactNode } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Lenis smooth scroll, ticked by GSAP so ScrollTrigger stays in sync (one loop driver). */
export default function SmoothScroll({ children }: { children: ReactNode }) {
    const lenisRef = useRef<LenisRef>(null);

    useEffect(() => {
        const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
        gsap.ticker.add(update);
        gsap.ticker.lagSmoothing(0);
        const lenis = lenisRef.current?.lenis;
        lenis?.on('scroll', ScrollTrigger.update);

        // Fonts and images change layout after first paint.
        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener('load', refresh);
        document.fonts?.ready.then(refresh);

        return () => {
            gsap.ticker.remove(update);
            lenis?.off('scroll', ScrollTrigger.update);
            window.removeEventListener('load', refresh);
        };
    }, []);

    return (
        <ReactLenis
            root
            ref={lenisRef}
            options={{ autoRaf: false, lerp: 0.09, anchors: { offset: -90 }, allowNestedScroll: true, autoToggle: true, stopInertiaOnNavigate: true }}
        >
            {children}
        </ReactLenis>
    );
}
