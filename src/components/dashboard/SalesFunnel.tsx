"use client";

import { useStore } from "@/lib/store";

export function SalesFunnel() {
    const { calls, appointments, deals } = useStore();

    // Calculate funnel metrics
    const totalCalls = calls.length;
    const totalAppts = calls.filter(c => c.result === "meeting_set").length; // Approximation or use appointments.length
    const totalDeals = deals.length;
    const closedDeals = deals.filter(d => d.status === "closed").length;

    // Visual max width logic (simple percentage relative to calls)
    const getWidth = (val: number, max: number) => {
        if (max === 0) return "0%";
        return `${Math.max((val / max) * 100, 10)}%`; // Min width 10%
    };

    const STAGES = [
        { label: "Calls Logged", value: totalCalls, color: "bg-gray-700", text: "text-gray-400" },
        { label: "Appointments", value: totalAppts, color: "bg-brand-lime/30", text: "text-brand-lime" },
        { label: "Deals Created", value: totalDeals, color: "bg-brand-lime/60", text: "text-white" },
        { label: "Closed Won", value: closedDeals, color: "bg-brand-lime", text: "text-black font-bold" },
    ];

    return (
        <div className="bg-app-panel border border-border rounded-2xl p-6 h-full flex flex-col justify-center">
            <h3 className="font-bold text-white mb-6">Sales Funnel</h3>

            <div className="space-y-4">
                {STAGES.map((stage, idx) => (
                    <div key={idx} className="relative">
                        <div className="flex items-center justify-between text-xs mb-1 px-1">
                            <span className="text-gray-400">{stage.label}</span>
                            <span className="text-gray-200 font-mono">{stage.value}</span>
                        </div>
                        <div className="h-2 w-full bg-gray-800/50 rounded-full overflow-hidden">
                            <div
                                className={`h-full rounded-full ${stage.color} transition-all duration-500`}
                                style={{ width: getWidth(stage.value, totalCalls) }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
