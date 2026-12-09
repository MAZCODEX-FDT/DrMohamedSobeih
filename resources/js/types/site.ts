import type { Locale } from '@/lib/i18n';

export interface SiteSettings {
    doctor: {
        name: string;
        short_name: string;
        title: string;
        subtitle: string;
        bio: string;
        quote: string;
        credentials: string[];
        photo: string | null;
        portrait: string | null;
        logo?: string | null;
    };
    hero: { eyebrow: string; headline: string; subheadline: string; cta_primary: string; cta_secondary: string };
    about: { statement: string };
    stats: { value: number; suffix: string; label: string }[];
    pillars: { title: string; text: string }[];
    journey: { title: string; text: string }[];
    guide?: { before?: GuideItem[]; day?: GuideItem[]; after?: GuideItem[]; warnings?: GuideItem[] };
    contact: { phone: string; whatsapp: string; email: string; emergency_note: string };
    social: Record<string, string>;
    seo: { title: string; description: string; google_analytics?: string };
}

export interface GuideItem {
    title: string;
    text: string;
}

export interface ServiceCard {
    id: number;
    slug: string;
    title: string;
    excerpt: string | null;
    highlights: string[] | null;
    icon: string | null;
    image: string | null;
}

export interface ClinicItem {
    id: number;
    name: string;
    address: string;
    hours: string | null;
    phone: string | null;
    map_url: string | null;
}

export interface PostCard {
    id: number;
    slug: string;
    title: string;
    excerpt: string | null;
    category: string | null;
    cover: string | null;
    date: string | null;
}

export interface SitePageProps {
    locale: Locale;
    site: SiteSettings;
    flash: { success?: string | null };
    footerPages?: { slug: string; title: string }[];
    [key: string]: unknown;
}
