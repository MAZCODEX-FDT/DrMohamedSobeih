import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { usePage } from '@inertiajs/react';
import { CheckCircle2, ImagePlus, Plus, Trash2, X } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';

export type FieldType =
    | 'text'
    | 'textarea'
    | 'number'
    | 'switch'
    | 'select'
    | 'date'
    | 'datetime'
    | 'slug'
    | 'image'
    | 'tr-text'
    | 'tr-textarea'
    | 'tr-richtext'
    | 'tr-list'
    | 'repeater';

export interface FieldDef {
    name: string;
    label: string;
    type: FieldType;
    required?: boolean;
    help?: string;
    group?: string;
    options?: Record<string, string>;
    fields?: FieldDef[]; // for repeater
}

export type Tr = { en?: string; ar?: string };

export const textareaClass =
    'border-input placeholder:text-muted-foreground focus-visible:ring-ring/50 flex min-h-24 w-full rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:ring-[3px] focus-visible:border-ring';

export const selectClass =
    'border-input flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-sm shadow-xs outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50';

function Lang({ children }: { children: string }) {
    return <span className="bg-muted text-muted-foreground rounded px-1.5 py-0.5 text-[10px] font-bold tracking-wider uppercase">{children}</span>;
}

export function FieldShell({
    label,
    help,
    error,
    required,
    children,
}: {
    label: string;
    help?: string;
    error?: string;
    required?: boolean;
    children: ReactNode;
}) {
    return (
        <div className="space-y-2">
            <Label className="text-sm font-medium">
                {label}
                {required && <span className="text-[#B87333]"> *</span>}
            </Label>
            {children}
            {help && <p className="text-muted-foreground text-xs">{help}</p>}
            {error && <p className="text-xs text-red-600">{error}</p>}
        </div>
    );
}

function TrField({ value, onChange, multiline, rich }: { value: Tr | null; onChange: (v: Tr) => void; multiline?: boolean; rich?: boolean }) {
    const v = value ?? {};
    const box = (lang: 'en' | 'ar') =>
        multiline ? (
            <textarea
                dir={lang === 'ar' ? 'rtl' : 'ltr'}
                className={cn(textareaClass, rich && 'min-h-64 font-mono text-[13px]')}
                value={v[lang] ?? ''}
                onChange={(e) => onChange({ ...v, [lang]: e.target.value })}
            />
        ) : (
            <Input dir={lang === 'ar' ? 'rtl' : 'ltr'} value={v[lang] ?? ''} onChange={(e) => onChange({ ...v, [lang]: e.target.value })} />
        );
    return (
        <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-1.5">
                <Lang>English</Lang>
                {box('en')}
            </div>
            <div className="space-y-1.5">
                <Lang>العربية</Lang>
                {box('ar')}
            </div>
        </div>
    );
}

function TrList({ value, onChange }: { value: Tr[] | null; onChange: (v: Tr[]) => void }) {
    const items = value ?? [];
    return (
        <div className="space-y-2">
            {items.map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                    <div className="grid flex-1 gap-2 md:grid-cols-2">
                        <Input
                            placeholder="English"
                            value={item.en ?? ''}
                            onChange={(e) => onChange(items.map((x, k) => (k === i ? { ...x, en: e.target.value } : x)))}
                        />
                        <Input
                            dir="rtl"
                            placeholder="العربية"
                            value={item.ar ?? ''}
                            onChange={(e) => onChange(items.map((x, k) => (k === i ? { ...x, ar: e.target.value } : x)))}
                        />
                    </div>
                    <button
                        type="button"
                        onClick={() => onChange(items.filter((_, k) => k !== i))}
                        className="text-muted-foreground mt-1.5 rounded p-1.5 hover:bg-red-50 hover:text-red-600"
                    >
                        <Trash2 className="size-4" />
                    </button>
                </div>
            ))}
            <button
                type="button"
                onClick={() => onChange([...items, { en: '', ar: '' }])}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B87333] hover:underline"
            >
                <Plus className="size-4" /> Add item
            </button>
        </div>
    );
}

export function ImageField({ url, onFile, onRemove }: { url: string | null; onFile: (f: File | null) => void; onRemove: () => void }) {
    const [preview, setPreview] = useState<string | null>(url);
    useEffect(() => setPreview(url), [url]);
    return (
        <div className="flex items-center gap-4">
            <div className="bg-muted/40 relative grid size-28 shrink-0 place-items-center overflow-hidden rounded-lg border border-dashed">
                {preview ? <img src={preview} className="h-full w-full object-cover" /> : <ImagePlus className="text-muted-foreground size-6" />}
                {preview && (
                    <button
                        type="button"
                        onClick={() => {
                            setPreview(null);
                            onFile(null);
                            onRemove();
                        }}
                        className="absolute top-1 right-1 rounded-full bg-black/60 p-1 text-white"
                        aria-label="Remove image"
                    >
                        <X className="size-3" />
                    </button>
                )}
            </div>
            <label className="hover:bg-muted cursor-pointer rounded-md border px-3 py-2 text-sm font-medium">
                Choose image
                <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                        const f = e.target.files?.[0] ?? null;
                        onFile(f);
                        if (f) setPreview(URL.createObjectURL(f));
                    }}
                />
            </label>
            <span className="text-muted-foreground text-xs">JPG, PNG or WebP, up to 5 MB</span>
        </div>
    );
}

export function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            onClick={() => onChange(!checked)}
            className={cn(
                'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition',
                checked ? 'bg-[#001F5B]' : 'bg-muted-foreground/30',
            )}
        >
            <span className={cn('inline-block size-5 rounded-full bg-white shadow transition', checked ? 'translate-x-5' : 'translate-x-0.5')} />
        </button>
    );
}

type AnyValue = unknown;

function Repeater({
    field,
    value,
    onChange,
}: {
    field: FieldDef;
    value: Record<string, AnyValue>[] | null;
    onChange: (v: Record<string, AnyValue>[]) => void;
}) {
    const items = value ?? [];
    return (
        <div className="space-y-3">
            {items.map((item, i) => (
                <div key={i} className="bg-muted/20 relative space-y-4 rounded-lg border p-4">
                    <div className="flex items-center justify-between">
                        <span className="text-muted-foreground text-xs font-semibold">#{i + 1}</span>
                        <button
                            type="button"
                            onClick={() => onChange(items.filter((_, k) => k !== i))}
                            className="text-muted-foreground rounded p-1 hover:bg-red-50 hover:text-red-600"
                        >
                            <Trash2 className="size-4" />
                        </button>
                    </div>
                    {field.fields!.map((sub) => (
                        <FieldInput
                            key={sub.name}
                            field={sub}
                            value={item[sub.name]}
                            onChange={(v) => onChange(items.map((x, k) => (k === i ? { ...x, [sub.name]: v } : x)))}
                        />
                    ))}
                </div>
            ))}
            <button
                type="button"
                onClick={() => onChange([...items, {}])}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B87333] hover:underline"
            >
                <Plus className="size-4" /> Add
            </button>
        </div>
    );
}

/** Renders any field type except image (images need upload state, handled by callers). */
export function FieldInput({ field, value, onChange, error }: { field: FieldDef; value: AnyValue; onChange: (v: AnyValue) => void; error?: string }) {
    let control: ReactNode;
    switch (field.type) {
        case 'tr-text':
            control = <TrField value={value as Tr} onChange={onChange} />;
            break;
        case 'tr-textarea':
            control = <TrField value={value as Tr} onChange={onChange} multiline />;
            break;
        case 'tr-richtext':
            control = <TrField value={value as Tr} onChange={onChange} multiline rich />;
            break;
        case 'tr-list':
            control = <TrList value={value as Tr[]} onChange={onChange} />;
            break;
        case 'repeater':
            control = <Repeater field={field} value={value as Record<string, AnyValue>[]} onChange={onChange} />;
            break;
        case 'textarea':
            control = <textarea className={textareaClass} value={(value as string) ?? ''} onChange={(e) => onChange(e.target.value)} />;
            break;
        case 'switch':
            return (
                <div className="flex items-center justify-between gap-4">
                    <Label>{field.label}</Label>
                    <Toggle checked={!!value} onChange={onChange} />
                </div>
            );
        case 'select':
            control = (
                <select className={selectClass} value={(value as string) ?? ''} onChange={(e) => onChange(e.target.value)}>
                    <option value="">—</option>
                    {Object.entries(field.options ?? {}).map(([k, v]) => (
                        <option key={k} value={k}>
                            {v}
                        </option>
                    ))}
                </select>
            );
            break;
        case 'number':
            control = (
                <Input
                    type="number"
                    value={(value as number | string) ?? ''}
                    onChange={(e) => onChange(e.target.value === '' ? '' : Number(e.target.value))}
                />
            );
            break;
        case 'date':
            control = <Input type="date" value={((value as string) ?? '').slice(0, 10)} onChange={(e) => onChange(e.target.value)} />;
            break;
        case 'datetime':
            control = <Input type="datetime-local" value={((value as string) ?? '').slice(0, 16)} onChange={(e) => onChange(e.target.value)} />;
            break;
        default:
            control = (
                <Input value={(value as string) ?? ''} onChange={(e) => onChange(e.target.value)} dir={field.type === 'slug' ? 'ltr' : undefined} />
            );
    }
    return (
        <FieldShell label={field.label} help={field.help} error={error} required={field.required}>
            {control}
        </FieldShell>
    );
}

export function FlashToast() {
    const { flash } = usePage<{ flash?: { success?: string | null } }>().props;
    const [msg, setMsg] = useState<string | null>(null);
    useEffect(() => {
        if (flash?.success) {
            setMsg(flash.success);
            const id = setTimeout(() => setMsg(null), 3500);
            return () => clearTimeout(id);
        }
    }, [flash]);
    if (!msg) return null;
    return (
        <div className="fixed right-6 bottom-6 z-50 flex items-center gap-2 rounded-lg bg-[#001F5B] px-4 py-3 text-sm text-white shadow-xl">
            <CheckCircle2 className="size-4 text-[#F5DEB3]" /> {msg}
        </div>
    );
}

/** Errors from Laravel arrive as "title.en"; collapse them to the field name. */
export function fieldError(errors: Record<string, string>, name: string): string | undefined {
    return errors[name] ?? Object.entries(errors).find(([k]) => k.startsWith(name + '.'))?.[1];
}
