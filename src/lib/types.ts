// Entity Types
export type CallResult = 'no_answer' | 'not_interested' | 'interested' | 'meeting_set';
export type AgentStatus = 'active' | 'inactive';
export type AppointmentStatus = 'scheduled' | 'completed' | 'no_show' | 'cancelled';
export type AppointmentOutcome = 'sale' | 'rejected' | 'follow_up' | null;
export type DealStatus = 'pending' | 'closed' | 'lost';

export interface Agent {
    id: string;
    name: string;
    email: string;
    phone: string;
    status: AgentStatus;
    hireDate: string; // ISO date string
    avatarUrl?: string;
}

export interface Call {
    id: string;
    timestamp: string; // ISO datetime string
    agentId: string;
    contactName: string;
    contactPhone?: string;
    durationSec: number;
    result: CallResult;
    note?: string;
    appointmentId?: string | null;
}

export interface Appointment {
    id: string;
    datetime: string; // ISO datetime string
    leadName: string;
    agentId: string;
    status: AppointmentStatus;
    outcome: AppointmentOutcome;
    dealId?: string | null;
    notes?: string;
}

export interface Deal {
    id: string;
    leadName: string;
    agentId: string;
    amount: number; // USD cents
    status: DealStatus;
    createdAt: string; // ISO datetime string
}

// Form Types
export interface QuickAddCallFormData {
    contactName: string;
    agentId: string;
    durationSec: number;
    result: CallResult | '';
    note: string;
}

// Chart Data Types
export interface DurationByDayData {
    day: string;
    avgMinutes: number;
}

// KPI Types
export interface KpiData {
    callsPerDay: number;
    callsDelta: number;
    contactRate: number;
    contactRateDelta: number;
    appointmentRate: number;
    appointmentRateDelta: number;
    revenuePerAgent: number;
    revenuePerAgentDelta: number;
}

// Sales Rep Stats
export interface SalesRepStats {
    agent: Agent;
    calls: number;
    appointments: number;
    revenue: number;
}

// Funnel Data
export interface FunnelData {
    calls: number;
    appointments: number;
    deals: number;
    closedRevenue: number;
}
