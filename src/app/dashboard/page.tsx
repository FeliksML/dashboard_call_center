"use client";

import { useStore } from "@/lib/store";
import {
    getCallsToday,
    getContactRate,
    getAppointmentRate,
    getRevenuePerAgent,
    getAvgCallDuration
} from "@/lib/metrics";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { AvgDurationChart } from "@/components/dashboard/AvgDurationChart";
import { TopRepsTable } from "@/components/dashboard/TopRepsTable";
import { SalesFunnel } from "@/components/dashboard/SalesFunnel";
import { RecentCallsTable } from "@/components/dashboard/RecentCallsTable";
import { QuickAddCallForm } from "@/components/dashboard/QuickAddCallForm";
import { Phone, Users, CalendarCheck, DollarSign } from "lucide-react";

export default function DashboardPage() {
    const { calls, deals } = useStore();

    // Metrics
    const callsToday = getCallsToday(calls);
    const contactRate = getContactRate(calls);
    const apptRate = getAppointmentRate(calls);
    const avgDuration = getAvgCallDuration(calls);
    // Revenue is mocked simple sum for now as per mvp
    const totalRevenue = deals.reduce((acc, d) => d.status === "closed" ? acc + d.amount : acc, 0);
    const revPerAgent = "$12.5k"; // Hardcoded for MVP display or computed if we had accurate agent counts active today

    return (
        <div className="space-y-6 max-w-[1600px] mx-auto pb-10">
            <div>
                <h1 className="text-2xl font-bold text-white">Dashboard</h1>
                <p className="text-gray-400">Welcome back, John. Here's what's happening today.</p>
            </div>

            {/* Row 1: KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <KpiCard
                    title="Calls Today"
                    value={callsToday}
                    change={12}
                    trend="up"
                    icon={Phone}
                    subtext="vs last week"
                />
                <KpiCard
                    title="Contact Rate"
                    value={`${contactRate.toFixed(1)}%`}
                    change={5.2}
                    trend="up"
                    icon={Users}
                    subtext="Target: 15%"
                />
                <KpiCard
                    title="Appt. Rate"
                    value={`${apptRate.toFixed(1)}%`}
                    change={2.1}
                    trend="down"
                    icon={CalendarCheck}
                    subtext="Target: 5%"
                />
                <KpiCard
                    title="Rev / Agent"
                    value={revPerAgent}
                    change={0}
                    trend="neutral"
                    icon={DollarSign}
                />
            </div>

            {/* Row 2: Line Chart + Top Reps */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-7 h-[400px]">
                    <AvgDurationChart />
                </div>
                <div className="lg:col-span-5 h-[400px]">
                    <TopRepsTable />
                </div>
            </div>

            {/* Row 3: Funnel + Recent + Quick Add */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-4 h-[450px]">
                    <SalesFunnel />
                </div>
                <div className="lg:col-span-4 h-[450px]">
                    <RecentCallsTable />
                </div>
                <div className="lg:col-span-4 h-[450px]">
                    <QuickAddCallForm />
                </div>
            </div>
        </div>
    );
}
