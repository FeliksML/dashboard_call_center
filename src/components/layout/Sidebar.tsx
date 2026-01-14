"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Phone, Calendar, BadgeDollarSign, Users, ShieldPlus } from "lucide-react";

const NAV_ITEMS = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
    { id: "calls", label: "Calls", icon: Phone, href: "/calls" },
    { id: "appointments", label: "Appointments", icon: Calendar, href: "/appointments" },
    { id: "deals", label: "Deals", icon: BadgeDollarSign, href: "/deals" },
    { id: "agents", label: "Agents", icon: Users, href: "/agents" },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-20 lg:w-[260px] bg-app-panel border-r border-border flex flex-col transition-all duration-300">
            <div className="h-16 flex items-center px-6 border-b border-border">
                <ShieldPlus className="w-8 h-8 text-brand-lime shrink-0" />
                <span className="ml-3 font-bold text-lg text-white hidden lg:block truncate">
                    Call Center Tracker
                </span>
            </div>

            <nav className="flex-1 py-6 px-3 space-y-1">
                {NAV_ITEMS.map((item) => {
                    const isActive = pathname.startsWith(item.href);
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.id}
                            href={item.href}
                            className={cn(
                                "flex items-center px-3 py-3 rounded-xl transition-all group",
                                isActive
                                    ? "bg-brand-lime/10 text-brand-lime"
                                    : "text-gray-400 hover:bg-gray-800 hover:text-gray-100"
                            )}
                        >
                            <Icon className={cn("w-5 h-5 shrink-0", isActive ? "text-brand-lime" : "group-hover:text-white")} />
                            <span className={cn("ml-3 font-medium hidden lg:block", isActive ? "font-semibold" : "")}>
                                {item.label}
                            </span>
                            {isActive && (
                                <div className="absolute left-0 w-1 h-8 bg-brand-lime rounded-r-full" />
                            )}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-border">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-sm font-bold text-white">
                        JD
                    </div>
                    <div className="hidden lg:block overflow-hidden">
                        <p className="text-sm font-medium text-white truncate">John Doe</p>
                        <p className="text-xs text-gray-500 truncate">Manager</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
