'use client';

import { Search, Bell, Calendar, ChevronDown } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

export function Topbar() {
    return (
        <header className="fixed left-sidebar right-0 top-0 z-30 flex h-topbar items-center justify-between border-b border-border-default bg-bg-panel px-6">
            {/* Left: Date Range Picker (placeholder) */}
            <div className="flex items-center gap-2">
                <Button variant="secondary" size="sm" className="gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>This Week</span>
                    <ChevronDown className="h-4 w-4 text-text-muted" />
                </Button>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-3">
                {/* Search */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="h-9 w-48 rounded-input border border-border-default bg-white/[0.04] pl-9 pr-3 text-sm text-text-primary placeholder:text-text-muted transition-all focus:w-64 focus:border-border-focus focus:bg-white/[0.06] focus:outline-none"
                    />
                </div>

                {/* Notifications */}
                <button className="relative flex h-9 w-9 items-center justify-center rounded-button text-text-muted transition-colors hover:bg-white/[0.06] hover:text-text-primary">
                    <Bell className="h-5 w-5" />
                    <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-semantic-danger" />
                </button>

                {/* User Menu */}
                <button className="flex items-center gap-2 rounded-button px-2 py-1 transition-colors hover:bg-white/[0.06]">
                    <Avatar fallback="John Doe" size="sm" />
                    <span className="text-sm font-medium text-text-primary">John</span>
                    <ChevronDown className="h-4 w-4 text-text-muted" />
                </button>
            </div>
        </header>
    );
}
