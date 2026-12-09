import { Activity, Droplet, HeartPulse, Scale, ScanEye, ShieldCheck, Sparkles, Stethoscope, type LucideProps } from 'lucide-react';

const map = {
    laser: Sparkles,
    scale: Scale,
    intestine: Activity,
    shield: ShieldCheck,
    droplet: Droplet,
    stethoscope: Stethoscope,
    scope: ScanEye,
    heart: HeartPulse,
} as const;

export default function ServiceIcon({ name, ...props }: { name: string | null } & Omit<LucideProps, 'name'>) {
    const Icon = map[(name ?? 'scope') as keyof typeof map] ?? ScanEye;
    return <Icon strokeWidth={1.25} {...props} />;
}
