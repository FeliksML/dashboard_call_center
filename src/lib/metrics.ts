import { Call, Deal, Appointment } from "./types";
import { isSameDay, parseISO } from "date-fns";

export function getCallsToday(calls: Call[]) {
    const today = new Date();
    return calls.filter(c => isSameDay(parseISO(c.timestamp), today)).length;
}

export function getContactRate(calls: Call[]) {
    if (calls.length === 0) return 0;
    const contacted = calls.filter(c => c.result !== "no_answer");
    return (contacted.length / calls.length) * 100;
}

export function getAppointmentRate(calls: Call[]) {
    if (calls.length === 0) return 0;
    const appts = calls.filter(c => c.result === "meeting_set");
    return (appts.length / calls.length) * 100;
}

export function getRevenuePerAgent(deals: Deal[]) {
    // Simple sum for MVP
    return deals.reduce((acc, deal) => deal.status === "closed" ? acc + deal.amount : acc, 0);
}

export function getAvgCallDuration(calls: Call[]) {
    if (calls.length === 0) return 0;
    const total = calls.reduce((acc, c) => acc + c.durationSec, 0);
    return Math.floor(total / calls.length / 60); // in minutes
}
