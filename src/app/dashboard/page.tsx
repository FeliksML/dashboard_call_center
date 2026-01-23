'use client';

import { useState, useMemo } from 'react';
import { useData } from '@/lib/mock';
import {
    calculateCallsPerDay,
    calculateContactRate,
    calculateAppointmentRate,
    calculateRevenuePerAgent,
    getAvgCallDurationByDay,
    getTopSalesReps,
    getSalesFunnelData,
    getCallsInPeriod,
    getPreviousPeriodCalls,
    calculateDelta,
} from '@/lib/metrics';
import { formatPercent, formatCurrency } from '@/lib/utils';
import { KpiCard } from '@/components/dashboard/KpiCard';
import { AvgCallDurationChart } from '@/components/dashboard/AvgCallDurationChart';
import { TopSalesRepsTable } from '@/components/dashboard/TopSalesRepsTable';
import { SalesFunnel } from '@/components/dashboard/SalesFunnel';
import { RecentCallsTable } from '@/components/dashboard/RecentCallsTable';
import { QuickAddCallForm } from '@/components/dashboard/QuickAddCallForm';
import { CreateAppointmentModal } from '@/components/dashboard/CreateAppointmentModal';

export default function DashboardPage() {
    const { agents, calls, appointments, deals } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalPrefill, setModalPrefill] = useState({ contactName: '', agentId: '' });

    // Calculate metrics
    const currentPeriodCalls = useMemo(() => getCallsInPeriod(calls, 7), [calls]);
    const previousPeriodCalls = useMemo(() => getPreviousPeriodCalls(calls, 7), [calls]);

    const todaysCalls = useMemo(() => calculateCallsPerDay(calls), [calls]);
    const yesterdaysCalls = useMemo(() => {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        return calculateCallsPerDay(calls, yesterday);
    }, [calls]);
    const callsDelta = useMemo(
        () => calculateDelta(todaysCalls, yesterdaysCalls),
        [todaysCalls, yesterdaysCalls]
    );

    const contactRate = useMemo(() => calculateContactRate(currentPeriodCalls), [currentPeriodCalls]);
    const prevContactRate = useMemo(() => calculateContactRate(previousPeriodCalls), [previousPeriodCalls]);
    const contactRateDelta = useMemo(
        () => calculateDelta(contactRate, prevContactRate),
        [contactRate, prevContactRate]
    );

    const appointmentRate = useMemo(() => calculateAppointmentRate(currentPeriodCalls), [currentPeriodCalls]);
    const prevAppointmentRate = useMemo(() => calculateAppointmentRate(previousPeriodCalls), [previousPeriodCalls]);
    const appointmentRateDelta = useMemo(
        () => calculateDelta(appointmentRate, prevAppointmentRate),
        [appointmentRate, prevAppointmentRate]
    );

    const revenuePerAgent = useMemo(() => calculateRevenuePerAgent(deals, agents), [deals, agents]);

    const chartData = useMemo(() => getAvgCallDurationByDay(calls, 7), [calls]);
    const topReps = useMemo(
        () => getTopSalesReps(agents, calls, appointments, deals, 5),
        [agents, calls, appointments, deals]
    );
    const funnelData = useMemo(
        () => getSalesFunnelData(calls, appointments, deals),
        [calls, appointments, deals]
    );

    const handleAppointmentPrompt = (contactName: string, agentId: string) => {
        setModalPrefill({ contactName, agentId });
        setIsModalOpen(true);
    };

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-h1 text-text-primary">Dashboard</h1>
                <p className="text-body text-text-muted mt-1">
                    Track your team&apos;s performance and manage calls
                </p>
            </div>

            {/* Row 1: KPI Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <KpiCard
                    title="Calls Today"
                    value={todaysCalls.toString()}
                    delta={callsDelta}
                />
                <KpiCard
                    title="Contact Rate"
                    value={formatPercent(contactRate)}
                    delta={contactRateDelta}
                />
                <KpiCard
                    title="Appointment Rate"
                    value={formatPercent(appointmentRate)}
                    delta={appointmentRateDelta}
                />
                <KpiCard
                    title="Revenue / Agent"
                    value={formatCurrency(revenuePerAgent).replace('$', '')}
                    prefix="$"
                />
            </div>

            {/* Row 2: Chart + Top Reps */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="lg:col-span-7">
                    <AvgCallDurationChart data={chartData} />
                </div>
                <div className="lg:col-span-5">
                    <TopSalesRepsTable data={topReps} />
                </div>
            </div>

            {/* Row 3: Funnel + Recent Calls + Quick Add */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="lg:col-span-5">
                    <SalesFunnel data={funnelData} />
                </div>
                <div className="lg:col-span-4">
                    <RecentCallsTable calls={calls} agents={agents} />
                </div>
                <div className="lg:col-span-3">
                    <QuickAddCallForm onAppointmentPrompt={handleAppointmentPrompt} />
                </div>
            </div>

            {/* Appointment Modal */}
            <CreateAppointmentModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                prefillContactName={modalPrefill.contactName}
                prefillAgentId={modalPrefill.agentId}
            />
        </div>
    );
}
