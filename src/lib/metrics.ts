import type { Call, Deal, Agent, DurationByDayData, SalesRepStats, FunnelData, Appointment } from './types';
import { startOfDay } from './utils';

/**
 * Calculate calls per day for a given date range
 */
export function calculateCallsPerDay(calls: Call[], targetDate?: Date): number {
    const date = targetDate || new Date();
    const dayStart = startOfDay(date);
    const dayEnd = new Date(dayStart);
    dayEnd.setDate(dayEnd.getDate() + 1);

    const callsOnDay = calls.filter(call => {
        const callDate = new Date(call.timestamp);
        return callDate >= dayStart && callDate < dayEnd;
    });

    return callsOnDay.length;
}

/**
 * Calculate average call duration in seconds
 */
export function calculateAvgCallDuration(calls: Call[]): number {
    if (calls.length === 0) return 0;
    const totalDuration = calls.reduce((sum, call) => sum + call.durationSec, 0);
    return Math.round(totalDuration / calls.length);
}

/**
 * Calculate contact rate (calls that were answered)
 */
export function calculateContactRate(calls: Call[]): number {
    if (calls.length === 0) return 0;
    const contactedCalls = calls.filter(call => call.result !== 'no_answer');
    return contactedCalls.length / calls.length;
}

/**
 * Calculate appointment rate (calls that resulted in meetings)
 */
export function calculateAppointmentRate(calls: Call[]): number {
    if (calls.length === 0) return 0;
    const meetingCalls = calls.filter(call => call.result === 'meeting_set');
    return meetingCalls.length / calls.length;
}

/**
 * Calculate revenue per agent for closed deals
 */
export function calculateRevenuePerAgent(deals: Deal[], agents: Agent[]): number {
    const activeAgents = agents.filter(a => a.status === 'active');
    if (activeAgents.length === 0) return 0;

    const closedDeals = deals.filter(deal => deal.status === 'closed');
    const totalRevenue = closedDeals.reduce((sum, deal) => sum + deal.amount, 0);

    return Math.round(totalRevenue / activeAgents.length);
}

/**
 * Get average call duration by day for chart
 */
export function getAvgCallDurationByDay(calls: Call[], days: number = 7): DurationByDayData[] {
    const result: DurationByDayData[] = [];

    for (let i = days - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dayStart = startOfDay(date);
        const dayEnd = new Date(dayStart);
        dayEnd.setDate(dayEnd.getDate() + 1);

        const callsOnDay = calls.filter(call => {
            const callDate = new Date(call.timestamp);
            return callDate >= dayStart && callDate < dayEnd;
        });

        const avgDuration = callsOnDay.length > 0
            ? callsOnDay.reduce((sum, call) => sum + call.durationSec, 0) / callsOnDay.length
            : 0;

        const dayLabel = date.toLocaleDateString('en-US', { weekday: 'short' });

        result.push({
            day: dayLabel,
            avgMinutes: Math.round((avgDuration / 60) * 10) / 10, // Round to 1 decimal
        });
    }

    return result;
}

/**
 * Get top sales reps by revenue
 */
export function getTopSalesReps(
    agents: Agent[],
    calls: Call[],
    appointments: Appointment[],
    deals: Deal[],
    limit: number = 5
): SalesRepStats[] {
    const activeAgents = agents.filter(a => a.status === 'active');

    const stats: SalesRepStats[] = activeAgents.map(agent => {
        const agentCalls = calls.filter(c => c.agentId === agent.id);
        const agentAppointments = appointments.filter(a => a.agentId === agent.id);
        const agentDeals = deals.filter(d => d.agentId === agent.id && d.status === 'closed');
        const revenue = agentDeals.reduce((sum, d) => sum + d.amount, 0);

        return {
            agent,
            calls: agentCalls.length,
            appointments: agentAppointments.length,
            revenue,
        };
    });

    return stats.sort((a, b) => b.revenue - a.revenue).slice(0, limit);
}

/**
 * Get sales funnel data
 */
export function getSalesFunnelData(
    calls: Call[],
    appointments: Appointment[],
    deals: Deal[]
): FunnelData {
    const closedDeals = deals.filter(d => d.status === 'closed');
    const closedRevenue = closedDeals.reduce((sum, d) => sum + d.amount, 0);

    return {
        calls: calls.length,
        appointments: appointments.length,
        deals: deals.length,
        closedRevenue,
    };
}

/**
 * Calculate delta between current and previous period
 */
export function calculateDelta(current: number, previous: number): number {
    if (previous === 0) return current > 0 ? 1 : 0;
    return (current - previous) / previous;
}

/**
 * Get calls for a specific period
 */
export function getCallsInPeriod(calls: Call[], daysBack: number): Call[] {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - daysBack);
    cutoff.setHours(0, 0, 0, 0);

    return calls.filter(call => new Date(call.timestamp) >= cutoff);
}

/**
 * Get previous period calls for comparison
 */
export function getPreviousPeriodCalls(calls: Call[], daysBack: number): Call[] {
    const periodEnd = new Date();
    periodEnd.setDate(periodEnd.getDate() - daysBack);
    periodEnd.setHours(0, 0, 0, 0);

    const periodStart = new Date(periodEnd);
    periodStart.setDate(periodStart.getDate() - daysBack);

    return calls.filter(call => {
        const callDate = new Date(call.timestamp);
        return callDate >= periodStart && callDate < periodEnd;
    });
}
