import { Link } from '@inertiajs/react';

interface AuthLayoutProps {
    children: React.ReactNode;
    name?: string;
    title?: string;
    description?: string;
}

export default function AuthSimpleLayout({ children, title, description }: AuthLayoutProps) {
    return (
        <div className="relative flex min-h-svh flex-col items-center justify-center gap-6 overflow-hidden bg-[#000F2E] p-6 md:p-10">
            <div className="pointer-events-none absolute -top-40 -right-20 size-[520px] rounded-full bg-[#B87333]/25 blur-[130px]" />
            <div className="pointer-events-none absolute -bottom-40 -left-20 size-[480px] rounded-full bg-[#2C4A7C]/50 blur-[130px]" />
            <div className="relative w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl">
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col items-center gap-4">
                        <Link href={'/'} className="flex flex-col items-center gap-2 font-medium">
                            <div className="grid size-12 place-items-center rounded-xl bg-[#001F5B]">
                                <svg viewBox="0 0 48 48" className="size-7" aria-hidden>
                                    <path
                                        d="M12 34V14l12 13 12-13v20"
                                        fill="none"
                                        stroke="#B87333"
                                        strokeWidth="4"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>
                            <span className="sr-only">{title}</span>
                        </Link>
                        <div className="space-y-2 text-center">
                            <h1 className="text-xl font-medium text-[#001F5B]">{title}</h1>
                            <p className="text-muted-foreground text-center text-sm">{description}</p>
                        </div>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}
