import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavGroup, type NavItem, type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import {
    BookOpenText,
    CalendarCheck,
    ClipboardList,
    ExternalLink,
    FileText,
    HelpCircle,
    Images,
    LayoutGrid,
    MapPin,
    MessageSquareQuote,
    Search,
    Settings2,
    Stethoscope,
    UserRound,
} from 'lucide-react';
import AppLogo from './app-logo';

export function AppSidebar() {
    const { newBookings, pendingReviews } = usePage<SharedData>().props;

    const groups: NavGroup[] = [
        {
            title: 'Overview',
            items: [
                { title: 'Dashboard', url: '/admin', icon: LayoutGrid },
                { title: 'Bookings', url: '/admin/appointments', icon: CalendarCheck, badge: (newBookings as number) || undefined },
            ],
        },
        {
            title: 'Content',
            items: [
                { title: 'Services', url: '/admin/services', icon: Stethoscope },
                { title: 'Journal', url: '/admin/posts', icon: BookOpenText },
                { title: 'Testimonials', url: '/admin/testimonials', icon: MessageSquareQuote, badge: (pendingReviews as number) || undefined },
                { title: 'FAQs', url: '/admin/faqs', icon: HelpCircle },
                { title: 'Gallery', url: '/admin/gallery', icon: Images },
                { title: 'Clinics', url: '/admin/clinics', icon: MapPin },
                { title: 'Pages', url: '/admin/pages', icon: FileText },
            ],
        },
        {
            title: 'Site',
            items: [
                { title: 'Doctor & home page', url: '/admin/settings/doctor', icon: UserRound },
                { title: 'Patient guide', url: '/admin/settings/guide', icon: ClipboardList },
                { title: 'Contact & social', url: '/admin/settings/contact', icon: Settings2 },
                { title: 'SEO', url: '/admin/settings/seo', icon: Search },
            ],
        },
    ];

    const footerNavItems: NavItem[] = [
        { title: 'View website (AR)', url: '/ar', icon: ExternalLink },
        { title: 'View website (EN)', url: '/en', icon: ExternalLink },
    ];

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/admin" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain groups={groups} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
