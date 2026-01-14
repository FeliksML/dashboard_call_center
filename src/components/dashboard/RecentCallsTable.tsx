"use client";

import { useStore } from "@/lib/store";
import { format, parseISO } from "date-fns";
import { Clock, PhoneOutgoing, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

export function RecentCallsTable() {
    const { calls } = useStore();

    // Take last 5 calls
    const recentCalls = calls.slice(0, 5);

    const getResultBadge = (result: string) => {
        switch (result) {
            case "meeting_set": return "text-brand-lime bg-brand-lime/10";
            case "interested": return "text-sem-warning bg-sem-warning/10";
            case "not_interested": return "text-sem-danger bg-sem-danger/10";
            default: return "text-gray-400 bg-gray-800";
        }
    };

    const formatResult = (r: string) => r.replace("_", " ");

    return (
        <div className="bg-app-panel border border-border rounded-2xl p-6 h-full">
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-white">Recent Calls</h3>
                <button className="text-xs text-gray-500 hover:text-white transition-colors">View All</button>
            </div>

            <div className="space-y-4">
                {recentCalls.map((call) => (
                    <div key={call.id} className="flex items-center justify-between p-3 rounded-xl bg-app-bg/50 border border-border/50 hover:border-border transition-colors group">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 group-hover:bg-brand-lime/10 group-hover:text-brand-lime transition-colors">
                                <PhoneOutgoing className="w-4 h-4" />
                            </div>
                            <div>
                                <h4 className="text-sm font-medium text-gray-200">{call.contactName}</h4>
                                <div className="flex items-center gap-2 text-xs text-gray-500">
                                    <span>{format(parseISO(call.timestamp), "h:mm a")}</span>
                                    <span>•</span>
                                    <span className="flex items-center gap-1">
                                        <Clock className="w-3 h-3" />
                                        {Math.floor(call.durationSec / 60)}m {call.durationSec % 60}s
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <span className={cn("text-xs font-medium px-2.5 py-1 rounded-full capitalize", getResultBadge(call.result))}>
                                {formatResult(call.result)}
                            </span>
                            <button className="text-gray-600 hover:text-white">
                                <MoreHorizontal className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}

                {recentCalls.length === 0 && (
                    <div className="text-center py-10 text-gray-500 text-sm">
                        No calls yet. Start dialing!
                    </div>
                )}
            </div>
        </div>
    );
}
