'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
    Users,
    Phone,
    Calendar,
    Coins,
    BarChart3,
    ShieldPlus,
} from 'lucide-react';

const navItems = [
    { id: 'agents', label: 'Agents', icon: Users, href: '/agents' },
    { id: 'calls', label: 'Calls', icon: Phone, href: '/calls' },
    { id: 'appointments', label: 'Appointments', icon: Calendar, href: '/appointments' },
    { id: 'deals', label: 'Deals', icon: Coins, href: '/deals' },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3, href: '/dashboard' },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="fixed left-0 top-0 z-40 flex h-screen w-sidebar flex-col border-r border-border-default bg-bg-panel">
            {/* Brand Block */}
            <div className="flex h-topbar items-center gap-3 border-b border-border-default px-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-button bg-brand-lime-glow">
                    <ShieldPlus className="h-5 w-5 text-brand-lime" />
                </div>
                <div className="flex flex-col">
                    <span className="text-sm font-semibold text-text-primary">Call Center</span>
                    <span className="text-xs text-text-muted">Tracker</span>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-4">
                <ul className="space-y-1 px-3">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;

                        return (
                            <li key={item.id}>
                                <Link
                                    href={item.href}
                                    className={cn(
                                        'group relative flex items-center gap-3 rounded-button px-3 py-2.5 text-sm font-medium transition-all duration-180',
                                        isActive
                                            ? 'bg-brand-lime-glow text-brand-lime'
                                            : 'text-text-secondary hover:bg-white/[0.06] hover:text-text-primary'
                                    )}
                                >
                                    {/* Active indicator bar */}
                                    {isActive && (
                                        <span className="absolute left-0 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-r-full bg-brand-lime" />
                                    )}
                                    <Icon
                                        className={cn(
                                            'h-5 w-5 transition-colors',
                                            isActive
                                                ? 'text-brand-lime'
                                                : 'text-text-muted group-hover:text-text-secondary'
                                        )}
                                    />
                                    <span>{item.label}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Footer */}
            <div className="border-t border-border-default p-4">
                <p className="text-caption text-text-muted">© 2026 Call Center Tracker</p>
            </div>
        </aside>
    );
}
