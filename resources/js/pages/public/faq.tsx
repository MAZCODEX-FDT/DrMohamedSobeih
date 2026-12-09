import PageHero from '@/components/site/page-hero';
import { CtaBand, type Props } from '@/components/site/sections';
import SiteLayout, { useSite, WhatsAppIcon } from '@/layouts/site-layout';
import { cn } from '@/lib/utils';
import { Plus, Search } from 'lucide-react';
import { useState } from 'react';

function List({ faqs }: Pick<Props, 'faqs'>) {
    const { t, site } = useSite();
    const [q, setQ] = useState('');
    const [open, setOpen] = useState<number | null>(faqs[0]?.id ?? null);
    const needle = q.trim().toLowerCase();
    const shown = needle ? faqs.filter((f) => `${f.question} ${f.answer}`.toLowerCase().includes(needle)) : faqs;

    return (
        <section className="bg-ivory py-20 md:py-28">
            <div className="mx-auto max-w-4xl px-6">
                <label className="border-navy/15 focus-within:border-copper flex items-center gap-4 rounded-full border bg-white px-6 py-4 shadow-sm transition">
                    <Search className="text-copper size-5" />
                    <input
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                        placeholder={t('faq_search')}
                        className="text-navy placeholder:text-navy/40 w-full bg-transparent text-lg font-medium outline-none"
                    />
                </label>
                <div className="mt-10">
                    {shown.map((f) => {
                        const isOpen = open === f.id || !!needle;
                        return (
                            <div key={f.id} className="border-navy/15 border-b">
                                <button
                                    onClick={() => setOpen(open === f.id ? null : f.id)}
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
                                        'grid transition-all duration-500',
                                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                                    )}
                                >
                                    <div className="overflow-hidden">
                                        <p className="text-navy/70 pb-8 text-lg leading-relaxed">{f.answer}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                    {!shown.length && <p className="text-navy/55 py-16 text-center">{t('faq_none')}</p>}
                </div>

                <div className="bg-cream/60 mt-16 flex flex-col items-start justify-between gap-6 rounded-[2rem] p-8 md:flex-row md:items-center md:p-10">
                    <div>
                        <h3 className="font-display text-navy text-3xl">{t('still_questions')}</h3>
                        <p className="text-navy/65 mt-2">{t('still_questions_text')}</p>
                    </div>
                    <a
                        href={`https://wa.me/${site.contact.whatsapp}`}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#25D366] px-6 py-3.5 font-bold text-white"
                    >
                        <WhatsAppIcon className="size-5" /> {t('chat_whatsapp')}
                    </a>
                </div>
            </div>
        </section>
    );
}

export default function FaqPage({ faqs }: Pick<Props, 'faqs'>) {
    const { t } = useSite();
    return (
        <SiteLayout>
            <PageHero eyebrow={t('faq_eyebrow')} title={t('faq_title')} />
            <List faqs={faqs} />
            <CtaBand />
        </SiteLayout>
    );
}
