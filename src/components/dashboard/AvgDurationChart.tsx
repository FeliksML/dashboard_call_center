"use client";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

const data = [
    { day: "Mon", duration: 3.2 },
    { day: "Tue", duration: 4.5 },
    { day: "Wed", duration: 3.8 },
    { day: "Thu", duration: 5.1 },
    { day: "Fri", duration: 4.2 },
    { day: "Sat", duration: 2.5 },
    { day: "Sun", duration: 3.0 },
];

export function AvgDurationChart() {
    return (
        <div className="bg-app-panel border border-border rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-white">Avg. Call Duration</h3>
                <select className="bg-black/20 border border-border rounded-lg text-xs px-2 py-1 text-gray-400 focus:outline-none">
                    <option>Last 7 days</option>
                    <option>Last 30 days</option>
                </select>
            </div>

            <div className="h-[240px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                        <XAxis
                            dataKey="day"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#6b7280", fontSize: 12 }}
                            dy={10}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#6b7280", fontSize: 12 }}
                            unit="m"
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: "#11151B", borderColor: "#1F2937", borderRadius: "12px" }}
                            itemStyle={{ color: "#fff" }}
                        />
                        <Line
                            type="monotone"
                            dataKey="duration"
                            stroke="#C4FF38"
                            strokeWidth={3}
                            dot={{ fill: "#C4FF38", r: 4, strokeWidth: 0 }}
                            activeDot={{ r: 6, stroke: "rgba(196,255,56,0.3)", strokeWidth: 4 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
