export default function AppLogo() {
    return (
        <>
            <div className="flex aspect-square size-8 items-center justify-center rounded-md bg-[#001F5B]">
                <svg viewBox="0 0 48 48" className="size-5" aria-hidden>
                    <path d="M12 34V14l12 13 12-13v20" fill="none" stroke="#B87333" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>
            <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="mb-0.5 truncate leading-none font-semibold">Dr. Mohamed Hassan Sobeih</span>
                <span className="text-muted-foreground truncate text-xs">Content dashboard</span>
            </div>
        </>
    );
}
