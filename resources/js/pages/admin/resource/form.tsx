import { fieldError, FieldInput, FieldShell, ImageField, type FieldDef } from '@/components/admin/fields';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, LoaderCircle, Save } from 'lucide-react';
import type { FormEvent } from 'react';

interface Resource {
    slug: string;
    label: string;
    singular: string;
    fields: FieldDef[];
}

type Rec = Record<string, unknown> & { id?: number };

function initial(fields: FieldDef[], record: Rec | null) {
    const data: Record<string, unknown> = {};
    for (const f of fields) {
        const v = record?.[f.name];
        if (f.type === 'image') {
            data[f.name] = null;
            data[`${f.name}_remove`] = false;
        } else if (f.type === 'switch') data[f.name] = record ? !!v : f.name === 'is_published' || f.name === 'is_featured';
        else if (f.type.startsWith('tr-') && f.type !== 'tr-list') data[f.name] = v ?? { en: '', ar: '' };
        else if (f.type === 'tr-list') data[f.name] = v ?? [];
        else if (f.type === 'number') data[f.name] = v ?? 0;
        else if (f.type === 'select') data[f.name] = v != null ? String(v) : f.name === 'rating' ? '5' : '';
        else data[f.name] = v ?? '';
    }
    return data;
}

export default function ResourceForm({ resource, record }: { resource: Resource; record: Rec | null }) {
    const base = `/admin/${resource.slug}`;
    const isEdit = !!record?.id;
    const form = useForm(initial(resource.fields, record) as Record<string, never>);
    const { data, setData, processing, errors } = form;
    const errs = errors as Record<string, string>;

    const submit = (e: FormEvent) => {
        e.preventDefault();
        form.transform((d) => (isEdit ? { ...d, _method: 'put' } : d));
        form.post(isEdit ? `${base}/${record!.id}` : base, { forceFormData: true, preserveScroll: true });
    };

    const main = resource.fields.filter((f) => !f.group);
    const groups = [...new Set(resource.fields.filter((f) => f.group).map((f) => f.group!))];

    const render = (f: FieldDef) =>
        f.type === 'image' ? (
            <FieldShell key={f.name} label={f.label} help={f.help} error={fieldError(errs, f.name)} required={f.required}>
                <ImageField
                    url={(record?.[`${f.name}_url`] as string) ?? null}
                    onFile={(file) => setData(f.name as never, file as never)}
                    onRemove={() => setData(`${f.name}_remove` as never, true as never)}
                />
            </FieldShell>
        ) : (
            <FieldInput
                key={f.name}
                field={f}
                value={data[f.name as never]}
                onChange={(v) => setData(f.name as never, v as never)}
                error={fieldError(errs, f.name)}
            />
        );

    const title = `${isEdit ? 'Edit' : 'New'} ${resource.singular.toLowerCase()}`;

    return (
        <AppLayout
            breadcrumbs={[
                { title: resource.label, href: base },
                { title, href: '#' },
            ]}
        >
            <Head title={title} />
            <form onSubmit={submit} className="space-y-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <Button asChild variant="ghost" size="icon">
                            <Link href={base}>
                                <ArrowLeft className="size-4" />
                            </Link>
                        </Button>
                        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
                    </div>
                    <Button disabled={processing} className="bg-[#B87333] hover:bg-[#8B4513]">
                        {processing ? <LoaderCircle className="size-4 animate-spin" /> : <Save className="size-4" />} Save
                    </Button>
                </div>
                {Object.keys(errs).length > 0 && (
                    <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        Please fix the highlighted fields.
                    </div>
                )}
                <div className="grid gap-6 xl:grid-cols-3">
                    <div className="bg-card space-y-6 rounded-xl border p-6 xl:col-span-2">{main.map(render)}</div>
                    <div className="space-y-6">
                        {groups.map((g) => (
                            <div key={g} className="bg-card space-y-5 rounded-xl border p-6">
                                <h2 className="text-sm font-semibold">{g}</h2>
                                {resource.fields.filter((f) => f.group === g).map(render)}
                            </div>
                        ))}
                    </div>
                </div>
            </form>
        </AppLayout>
    );
}
