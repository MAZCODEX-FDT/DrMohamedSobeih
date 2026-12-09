import { FlashToast, type FieldDef } from '@/components/admin/fields';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';

interface Resource {
    slug: string;
    label: string;
    singular: string;
    fields: FieldDef[];
    columns: string[];
}

type Row = Record<string, unknown> & { id: number };

interface Paginated {
    data: Row[];
    links: { url: string | null; label: string; active: boolean }[];
    total: number;
}

function Cell({ field, value }: { field?: FieldDef; value: unknown }) {
    if (!field) {
        return <span>{value ? String(value).slice(0, 16).replace('T', ' ') : '—'}</span>;
    }
    if (field.type === 'image') {
        return value ? <img src={value as string} className="size-12 rounded-md object-cover" /> : <div className="bg-muted size-12 rounded-md" />;
    }
    if (field.type === 'switch') {
        return value ? <Badge className="bg-emerald-600">Yes</Badge> : <Badge variant="secondary">No</Badge>;
    }
    if (field.type.startsWith('tr-') && value && typeof value === 'object') {
        const v = value as { en?: string; ar?: string };
        return (
            <div className="max-w-md">
                <div className="truncate font-medium">{v.en}</div>
                <div className="text-muted-foreground truncate text-xs" dir="rtl">
                    {v.ar}
                </div>
            </div>
        );
    }
    if (field.type === 'select') return <span>{field.options?.[String(value)] ?? String(value ?? '—')}</span>;
    if (field.type === 'datetime') return <span>{value ? String(value).slice(0, 10) : '—'}</span>;
    return <span className="truncate">{String(value ?? '—')}</span>;
}

export default function ResourceIndex({ resource, rows, filters }: { resource: Resource; rows: Paginated; filters: { q?: string } }) {
    const [q, setQ] = useState(filters.q ?? '');
    const base = `/admin/${resource.slug}`;
    const fieldMap = Object.fromEntries(resource.fields.map((f) => [f.name, f]));

    const search = (e: FormEvent) => {
        e.preventDefault();
        router.get(base, { q }, { preserveState: true, replace: true });
    };

    const destroy = (row: Row) => {
        if (window.confirm(`Delete this ${resource.singular.toLowerCase()}? This cannot be undone.`)) {
            router.delete(`${base}/${row.id}`, { preserveScroll: true });
        }
    };

    return (
        <AppLayout breadcrumbs={[{ title: resource.label, href: base }]}>
            <Head title={resource.label} />
            <div className="space-y-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">{resource.label}</h1>
                        <p className="text-muted-foreground text-sm">{rows.total} total · content appears in Arabic and English on the website</p>
                    </div>
                    <div className="flex gap-2">
                        <form onSubmit={search} className="relative">
                            <Search className="text-muted-foreground absolute top-2.5 left-2.5 size-4" />
                            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" className="w-56 pl-8" />
                        </form>
                        <Button asChild className="bg-[#001F5B] hover:bg-[#2C4A7C]">
                            <Link href={`${base}/create`}>
                                <Plus className="size-4" /> New {resource.singular.toLowerCase()}
                            </Link>
                        </Button>
                    </div>
                </div>

                <div className="bg-card overflow-x-auto rounded-xl border">
                    <table className="w-full text-sm">
                        <thead className="bg-muted/40 text-muted-foreground border-b text-left text-xs tracking-wide uppercase">
                            <tr>
                                {resource.columns.map((c) => (
                                    <th key={c} className="px-4 py-3 font-medium">
                                        {fieldMap[c]?.label ?? c.replace('_', ' ')}
                                    </th>
                                ))}
                                <th className="px-4 py-3" />
                            </tr>
                        </thead>
                        <tbody>
                            {rows.data.map((row) => (
                                <tr key={row.id} className="hover:bg-muted/30 border-b last:border-0">
                                    {resource.columns.map((c) => (
                                        <td key={c} className="px-4 py-3 align-middle">
                                            <Cell field={fieldMap[c]} value={row[c]} />
                                        </td>
                                    ))}
                                    <td className="px-4 py-3 text-right whitespace-nowrap">
                                        <Button asChild variant="ghost" size="sm">
                                            <Link href={`${base}/${row.id}/edit`}>
                                                <Pencil className="size-4" /> Edit
                                            </Link>
                                        </Button>
                                        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700" onClick={() => destroy(row)}>
                                            <Trash2 className="size-4" />
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                            {rows.data.length === 0 && (
                                <tr>
                                    <td colSpan={resource.columns.length + 1} className="text-muted-foreground px-4 py-16 text-center">
                                        Nothing here yet.{' '}
                                        <Link href={`${base}/create`} className="font-medium text-[#B87333] underline">
                                            Create the first one
                                        </Link>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {rows.links.length > 3 && (
                    <div className="flex flex-wrap gap-1">
                        {rows.links.map((l, i) => (
                            <Link
                                key={i}
                                href={l.url ?? '#'}
                                preserveScroll
                                className={`rounded-md px-3 py-1.5 text-sm ${l.active ? 'bg-[#001F5B] text-white' : 'hover:bg-muted'} ${!l.url ? 'pointer-events-none opacity-40' : ''}`}
                                dangerouslySetInnerHTML={{ __html: l.label }}
                            />
                        ))}
                    </div>
                )}
            </div>
            <FlashToast />
        </AppLayout>
    );
}
