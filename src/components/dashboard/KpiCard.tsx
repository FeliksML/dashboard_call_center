"use client";

import { LucideIcon, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface KpiCardProps {
    title: string;
    value: string | number;
    change?: number; // percentage
    trend?: "up" | "down" | "neutral";
    icon?: LucideIcon;
    subtext?: string;
}

export function KpiCard({ title, value, change, trend, icon: Icon, subtext }: KpiCardProps) {
    const isPositive = trend === "up";
    const isNegative = trend === "down";

    return (
        <div className="bg-app-panel border border-border rounded-2xl p-5 flex flex-col justify-between hover:border-border/60 transition-colors">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-400">{title}</p>
                    <h3 className="text-2xl font-bold text-white mt-2">{value}</h3>
                </div>
                {Icon && (
                    <div className="w-10 h-10 rounded-full bg-app-panel2 border border-border flex items-center justify-center text-brand-lime">
                        <Icon className="w-5 h-5" />
                    </div>
                )}
            </div>

            <div className="flex items-center gap-2 mt-4">
                {change !== undefined && (
                    <div
                        className={cn(
                            "flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full",
                            isPositive && "bg-sem-success/15 text-sem-success",
                            isNegative && "bg-sem-danger/15 text-sem-danger",
                            !isPositive && !isNegative && "bg-gray-800 text-gray-400"
                        )}
                    >
                        {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        {Math.abs(change)}%
                    </div>
                )}
                {subtext && <p className="text-xs text-gray-500">{subtext}</p>}
            </div>
        </div>
    );
}
