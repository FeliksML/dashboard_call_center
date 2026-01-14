"use client";

import { User } from "lucide-react"; // Placeholder for avatar
import { Agent } from "@/lib/types";

// Mock ranking data for display
const RANKING = [
    { id: "a1", name: "Sarah Connor", calls: 45, apps: 12, rev: "$12,450" },
    { id: "a2", name: "John Wick", calls: 38, apps: 15, rev: "$15,200" },
    { id: "a5", name: "Dominic Toretto", calls: 32, apps: 8, rev: "$8,100" },
    { id: "a4", name: "James Bond", calls: 28, apps: 10, rev: "$11,500" },
];

export function TopRepsTable() {
    return (
        <div className="bg-app-panel border border-border rounded-2xl p-6 h-full">
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-white">Top Sales Reps</h3>
                <button className="text-xs text-brand-lime hover:underline">View All</button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="text-gray-500 border-b border-border/50 text-left">
                            <th className="pb-3 font-medium pl-2">Sales Rep</th>
                            <th className="pb-3 font-medium text-right">Calls</th>
                            <th className="pb-3 font-medium text-right">Appts</th>
                            <th className="pb-3 font-medium text-right">Revenue</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/30">
                        {RANKING.map((rep) => (
                            <tr key={rep.id} className="group hover:bg-white/5 transition-colors cursor-pointer">
                                <td className="py-3 pl-2 flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold text-gray-300">
                                        {rep.name.charAt(0)}
                                    </div>
                                    <span className="font-medium text-gray-200">{rep.name}</span>
                                </td>
                                <td className="py-3 text-right text-gray-400">{rep.calls}</td>
                                <td className="py-3 text-right text-gray-400">{rep.apps}</td>
                                <td className="py-3 text-right text-white font-medium">{rep.rev}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
