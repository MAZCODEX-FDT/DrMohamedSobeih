/**
 * Static-preview stand-in for @inertiajs/react (used only by vite.static.config.ts).
 * Pages render from JSON snapshots; links become plain links under the GitHub Pages base path,
 * and the booking form hands the request to WhatsApp instead of posting to Laravel.
 */
import { createContext, forwardRef, useContext, useEffect, useState, type AnchorHTMLAttributes, type ReactNode } from 'react';

export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(href?: string) {
    if (!href || !href.startsWith('/') || href.startsWith('//') || href.startsWith(BASE + '/')) return href;
    return BASE + href;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Page = { component: string; props: Record<string, any>; url: string; version?: string };

export const PageContext = createContext<Page | null>(null);

export function usePage<T = Record<string, unknown>>() {
    return useContext(PageContext) as unknown as { props: T; url: string; component: string };
}

export function Head({ title }: { title?: string; children?: ReactNode }) {
    useEffect(() => {
        if (title) document.title = title;
    }, [title]);
    return null;
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
    prefetch?: boolean;
    preserveScroll?: boolean;
    preserveState?: boolean;
    method?: string;
    as?: string;
};

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
    { href, prefetch, preserveScroll, preserveState, method, as, ...rest },
    ref,
) {
    void prefetch;
    void preserveScroll;
    void preserveState;
    void method;
    void as;
    return <a ref={ref} href={withBase(href)} {...rest} />;
});

let currentPage: Page | null = null;
export function setCurrentPage(p: Page) {
    currentPage = p;
}

type Opts = { onSuccess?: () => void; onFinish?: () => void; preserveScroll?: boolean };

export function useForm<T extends Record<string, unknown>>(initial: T) {
    const [data, setDataState] = useState<T>(initial);
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const setData = (key: keyof T | T, value?: unknown) =>
        typeof key === 'object' ? setDataState(key as T) : setDataState((d) => ({ ...d, [key]: value }));

    const post = (_url: string, opts: Opts = {}) => {
        const d = data as Record<string, string>;
        const errs: Record<string, string> = {};
        if (!d.name?.trim()) errs.name = '✱';
        if (!d.phone || !/^[0-9+\s()-]{8,}$/.test(d.phone)) errs.phone = '✱';
        setErrors(errs);
        if (Object.keys(errs).length) return;

        setProcessing(true);
        const props = currentPage?.props ?? {};
        const ar = props.locale === 'ar';
        const clinic = props.clinics?.find((c: { id: number }) => String(c.id) === String(d.clinic_id))?.name;
        const service = props.services?.find((s: { id: number }) => String(s.id) === String(d.service_id))?.title;
        const lines = [
            ar ? 'طلب حجز موعد' : 'Appointment request',
            `${ar ? 'الاسم' : 'Name'}: ${d.name}`,
            `${ar ? 'الموبايل' : 'Phone'}: ${d.phone}`,
            d.email && `Email: ${d.email}`,
            clinic && `${ar ? 'العيادة' : 'Clinic'}: ${clinic}`,
            service && `${ar ? 'السبب' : 'Reason'}: ${service}`,
            d.preferred_date && `${ar ? 'التاريخ' : 'Date'}: ${d.preferred_date}`,
            d.preferred_period && `${ar ? 'الوقت' : 'Time'}: ${d.preferred_period}`,
            d.message && `${ar ? 'ملاحظات' : 'Notes'}: ${d.message}`,
        ].filter(Boolean);
        const wa = props.site?.contact?.whatsapp ?? '';
        window.open(`https://wa.me/${wa}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
        setProcessing(false);
        opts.onSuccess?.();
        opts.onFinish?.();
    };

    return {
        data,
        setData,
        post,
        processing,
        errors,
        reset: () => setDataState(initial),
        transform: () => undefined,
        clearErrors: () => setErrors({}),
    };
}

export const router = {
    visit: (href: string) => (window.location.href = withBase(href) ?? href),
    get: (href: string) => (window.location.href = withBase(href) ?? href),
    post: () => undefined,
    patch: () => undefined,
    delete: () => undefined,
    reload: () => window.location.reload(),
};
