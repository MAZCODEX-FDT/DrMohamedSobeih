import { FieldInput, FieldShell, FlashToast, ImageField, type FieldDef } from '@/components/admin/fields';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import { Head, Link, router } from '@inertiajs/react';
import { LoaderCircle, Save } from 'lucide-react';
import { useState, type FormEvent } from 'react';

const trItem: FieldDef[] = [
    { name: 'title', label: 'Title', type: 'tr-text' },
    { name: 'text', label: 'Text', type: 'tr-textarea' },
];

const SCHEMAS: Record<string, { label: string; description: string; fields: FieldDef[] }> = {
    doctor: {
        label: 'Doctor profile',
        description: 'Name, titles, biography, credentials and photos used across the site.',
        fields: [
            { name: 'name', label: 'Full name', type: 'tr-text', required: true },
            { name: 'short_name', label: 'Short name', type: 'tr-text' },
            { name: 'title', label: 'Main title', type: 'tr-text' },
            { name: 'subtitle', label: 'Academic position', type: 'tr-text' },
            { name: 'bio', label: 'Biography', type: 'tr-textarea', help: 'Leave an empty line between paragraphs.' },
            { name: 'quote', label: 'Signature quote', type: 'tr-textarea' },
            { name: 'credentials', label: 'Credentials & memberships', type: 'tr-list' },
            {
                name: 'logo',
                label: 'Logo',
                type: 'image',
                help: 'The Sobeih logo used in the menu, footer and intro. PNG or SVG with a transparent background works best. Leave empty to use the built-in monogram.',
            },
            { name: 'photo', label: 'Hero photo', type: 'image', help: 'Portrait photo, ideally 1200×1500 px or larger.' },
            { name: 'portrait', label: 'About-section photo (optional)', type: 'image', help: 'Falls back to the hero photo.' },
        ],
    },
    hero: {
        label: 'Home hero',
        description: 'The first screen visitors see.',
        fields: [
            { name: 'eyebrow', label: 'Small line above headline', type: 'tr-text' },
            { name: 'headline', label: 'Headline', type: 'tr-text' },
            { name: 'subheadline', label: 'Intro text', type: 'tr-textarea' },
            { name: 'cta_primary', label: 'Main button', type: 'tr-text' },
            { name: 'cta_secondary', label: 'Second button', type: 'tr-text' },
        ],
    },
    about: {
        label: 'About statement',
        description: 'The large statement revealed on scroll.',
        fields: [{ name: 'statement', label: 'Statement', type: 'tr-textarea' }],
    },
    stats: {
        label: 'Key numbers',
        description: 'Animated counters on the home page.',
        fields: [
            {
                name: 'items',
                label: 'Numbers',
                type: 'repeater',
                fields: [
                    { name: 'value', label: 'Number', type: 'number' },
                    { name: 'suffix', label: 'Suffix (e.g. K, +, /7)', type: 'text' },
                    { name: 'label', label: 'Label', type: 'tr-text' },
                ],
            },
        ],
    },
    pillars: {
        label: 'Technology & recovery',
        description: 'The four highlight cards. The first one is shown large with “4K”.',
        fields: [{ name: 'items', label: 'Cards', type: 'repeater', fields: trItem }],
    },
    guide: {
        label: 'Patient guide',
        description: 'Checklists on the Patient guide page: before surgery, on the day, after surgery, and warning signs.',
        fields: [
            { name: 'before', label: 'Before surgery', type: 'repeater', fields: trItem },
            { name: 'day', label: 'On the day', type: 'repeater', fields: trItem },
            { name: 'after', label: 'After surgery', type: 'repeater', fields: trItem },
            { name: 'warnings', label: 'Warning signs (call the clinic)', type: 'repeater', fields: trItem },
        ],
    },
    journey: {
        label: 'Patient journey',
        description: 'The step-by-step timeline.',
        fields: [{ name: 'items', label: 'Steps', type: 'repeater', fields: trItem }],
    },
    contact: {
        label: 'Contact',
        description: 'Phone, WhatsApp and email used in buttons and the footer.',
        fields: [
            { name: 'phone', label: 'Main phone', type: 'text' },
            { name: 'whatsapp', label: 'WhatsApp number (international, digits only)', type: 'text', help: 'Example: 201276869639' },
            { name: 'email', label: 'Email', type: 'text' },
            { name: 'emergency_note', label: 'Emergency note', type: 'tr-text' },
        ],
    },
    social: {
        label: 'Social media',
        description: 'Leave empty to hide.',
        fields: ['facebook', 'instagram', 'youtube', 'tiktok', 'linkedin'].map((n) => ({
            name: n,
            label: n[0].toUpperCase() + n.slice(1) + ' URL',
            type: 'text' as const,
        })),
    },
    seo: {
        label: 'SEO',
        description: 'Search engine and social sharing defaults.',
        fields: [
            { name: 'title', label: 'Site title', type: 'tr-text' },
            { name: 'description', label: 'Meta description', type: 'tr-textarea', help: 'About 150 characters.' },
            { name: 'keywords', label: 'Keywords', type: 'textarea' },
            { name: 'og_image', label: 'Social share image', type: 'image', help: '1200×630 px recommended.' },
            { name: 'google_analytics', label: 'Google Analytics ID', type: 'text', help: 'Example: G-XXXXXXX' },
        ],
    },
};

// List-type groups are stored as plain arrays; the editor wraps them in { items }.
const LIST_GROUPS = ['stats', 'pillars', 'journey'];

interface Props {
    group: string;
    groups: string[];
    value: Record<string, unknown> | unknown[];
    urls: Record<string, string | null>;
}

export default function Settings({ group, groups, value, urls }: Props) {
    const schema = SCHEMAS[group];
    const isList = LIST_GROUPS.includes(group);
    const [data, setData] = useState<Record<string, unknown>>(() => (isList ? { items: value ?? [] } : { ...(value as Record<string, unknown>) }));
    const [files, setFiles] = useState<Record<string, File | null>>({});
    const [remove, setRemove] = useState<Record<string, boolean>>({});
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const submit = (e: FormEvent) => {
        e.preventDefault();
        const payload = isList
            ? data.items
            : Object.fromEntries(Object.entries(data).filter(([k]) => !schema.fields.find((f) => f.name === k && f.type === 'image')));
        router.post(
            `/admin/settings/${group}`,
            { value: JSON.stringify(payload), files: Object.fromEntries(Object.entries(files).filter(([, f]) => f)), remove } as never,
            {
                forceFormData: true,
                preserveScroll: true,
                onStart: () => setProcessing(true),
                onFinish: () => setProcessing(false),
                onError: (e) => setErrors(e as Record<string, string>),
                onSuccess: () => setErrors({}),
            },
        );
    };

    return (
        <AppLayout
            breadcrumbs={[
                { title: 'Site settings', href: '/admin/settings' },
                { title: schema.label, href: '#' },
            ]}
        >
            <Head title={schema.label} />
            <div className="grid gap-6 p-4 md:p-6 lg:grid-cols-[220px_1fr]">
                <nav className="flex gap-1 overflow-x-auto lg:flex-col">
                    {groups.map((g) => (
                        <Link
                            key={g}
                            href={`/admin/settings/${g}`}
                            className={cn(
                                'rounded-md px-3 py-2 text-sm whitespace-nowrap',
                                g === group ? 'bg-[#001F5B] font-medium text-white' : 'text-muted-foreground hover:bg-muted',
                            )}
                        >
                            {SCHEMAS[g]?.label ?? g}
                        </Link>
                    ))}
                </nav>
                <form key={group} onSubmit={submit} className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-semibold tracking-tight">{schema.label}</h1>
                            <p className="text-muted-foreground text-sm">{schema.description}</p>
                        </div>
                        <Button disabled={processing} className="bg-[#B87333] hover:bg-[#8B4513]">
                            {processing ? <LoaderCircle className="size-4 animate-spin" /> : <Save className="size-4" />} Save
                        </Button>
                    </div>
                    {Object.keys(errors).length > 0 && (
                        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                            {Object.values(errors).join(' ')}
                        </div>
                    )}
                    <div className="bg-card space-y-6 rounded-xl border p-6">
                        {schema.fields.map((f) =>
                            f.type === 'image' ? (
                                <FieldShell key={f.name} label={f.label} help={f.help}>
                                    <ImageField
                                        url={urls[f.name] ?? null}
                                        onFile={(file) => setFiles((x) => ({ ...x, [f.name]: file }))}
                                        onRemove={() => setRemove((x) => ({ ...x, [f.name]: true }))}
                                    />
                                </FieldShell>
                            ) : (
                                <FieldInput key={f.name} field={f} value={data[f.name]} onChange={(v) => setData((d) => ({ ...d, [f.name]: v }))} />
                            ),
                        )}
                    </div>
                </form>
            </div>
            <FlashToast />
        </AppLayout>
    );
}
