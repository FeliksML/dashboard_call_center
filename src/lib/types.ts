export type EntityStatus = "active" | "inactive";
export type CallResult = "no_answer" | "not_interested" | "interested" | "meeting_set";
export type ApptStatus = "scheduled" | "completed" | "no_show" | "cancelled";
export type DealStatus = "pending" | "closed" | "lost";

export interface Agent {
    id: string;
    name: string;
    email: string;
    status: EntityStatus;
    hireDate: string;
    avatarUrl?: string; // Mock avatar
}

export interface Call {
    id: string;
    timestamp: string; // ISO
    agentId: string;
    contactName: string;
    durationSec: number;
    result: CallResult;
    note?: string;
}

export interface Appointment {
    id: string;
    datetime: string;
    leadName: string;
    agentId: string;
    status: ApptStatus;
    outcome?: "sale" | "rejected" | "follow_up";
    dealId?: string;
}

export interface Deal {
    id: string;
    leadName: string;
    agentId: string;
    amount: number;
    status: DealStatus;
    createdAt: string;
}
