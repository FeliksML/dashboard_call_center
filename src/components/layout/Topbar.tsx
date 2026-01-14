"use client";

import { Bell, Search, Calendar as CalendarIcon } from "lucide-react";

export function Topbar() {
    return (
        <header className="h-16 flex items-center justify-between px-6 bg-app-bg/50 backdrop-blur border-b border-border sticky top-0 z-10">
            {/* Date Range Picker Placeholder */}
            <div className="flex items-center gap-2 px-3 py-2 bg-app-panel rounded-lg border border-border text-sm text-gray-300 cursor-pointer hover:border-gray-600 transition-colors">
                <CalendarIcon className="w-4 h-4 text-brand-lime" />
                <span>Today: Oct 24, 2024</span>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative hidden md:block">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="h-10 pl-9 pr-4 bg-app-panel border border-border rounded-lg text-sm text-gray-200 focus:outline-none focus:border-brand-lime/50 w-64"
                    />
                </div>

                <button className="relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-app-panel transition-colors text-gray-400 hover:text-white">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-brand-lime rounded-full border border-app-bg" />
                </button>
            </div>
        </header>
    );
}
