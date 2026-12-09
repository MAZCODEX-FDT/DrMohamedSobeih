import AnimatedContent from '@/components/reactbits/AnimatedContent';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import SectionHeading from '@/components/site/section-heading';
import { useSite } from '@/layouts/site-layout';
import { Link } from '@inertiajs/react';
import { ArrowUpRight, CalendarCheck, ClipboardList, Scale } from 'lucide-react';

/** Home-page strip that points to the interactive patient tools. */
export default function ToolsStrip() {
    const { t, base } = useSite();
    const tools = [
        { href: `${base}/patient-guide`, icon: ClipboardList, title: t('nav_guide'), text: t('tool_guide_text') },
        { href: `${base}/bmi-calculator`, icon: Scale, title: t('nav_bmi'), text: t('tool_bmi_text') },
        { href: `${base}/book`, icon: CalendarCheck, title: t('nav_book'), text: t('tool_book_text') },
    ];
    return (
        <section className="bg-cream/40 py-28 md:py-36">
            <div className="mx-auto max-w-7xl px-6">
                <SectionHeading eyebrow={t('tools_eyebrow')} title={t('tools_title')} />
                <div className="mt-16 grid gap-5 md:grid-cols-3">
                    {tools.map((x, i) => (
                        <AnimatedContent key={x.href} distance={60} delay={i * 0.1}>
                            <Link href={x.href} className="group block h-full">
                                <SpotlightCard
                                    theme="light"
                                    spotlightColor="rgba(184, 115, 51, 0.22)"
                                    className="!border-navy/10 !h-full !rounded-[1.75rem] !bg-white !p-0"
                                >
                                    <div className="flex h-full min-h-[300px] flex-col p-8 md:p-10">
                                        <span className="bg-navy text-cream grid size-14 place-items-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6">
                                            <x.icon className="size-6" />
                                        </span>
                                        <h3 className="font-display text-navy mt-12 text-3xl">{x.title}</h3>
                                        <p className="text-navy/65 mt-3 leading-relaxed">{x.text}</p>
                                        <span className="text-copper mt-6 inline-flex items-center gap-2 text-sm font-bold">
                                            {t('open')}{' '}
                                            <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45 rtl:-scale-x-100" />
                                        </span>
                                    </div>
                                </SpotlightCard>
                            </Link>
                        </AnimatedContent>
                    ))}
                </div>
            </div>
        </section>
    );
}
