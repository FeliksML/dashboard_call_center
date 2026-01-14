import { Agent, Call, Appointment, Deal } from "./types";
import { format, subDays, subMinutes } from "date-fns";

export const AGENTS: Agent[] = [
    { id: "a1", name: "Sarah Connor", status: "active", email: "sarah@example.com", hireDate: "2023-01-15" },
    { id: "a2", name: "John Wick", status: "active", email: "john@example.com", hireDate: "2023-03-22" },
    { id: "a3", name: "Ellen Ripley", status: "inactive", email: "ellen@example.com", hireDate: "2022-11-01" },
    { id: "a4", name: "James Bond", status: "active", email: "007@example.com", hireDate: "2024-01-10" },
    { id: "a5", name: "Dominic Toretto", status: "active", email: "dom@example.com", hireDate: "2023-06-30" },
];

export const MOCK_CALLS: Call[] = [
    // Generate some calls for the last 7 days
    ...Array.from({ length: 50 }).map((_, i) => {
        const agents = AGENTS.filter(a => a.status === 'active');
        const agent = agents[Math.floor(Math.random() * agents.length)];
        const date = subDays(new Date(), Math.floor(i / 10)); // spread over days
        const time = subMinutes(date, Math.random() * 480 + 60 * 9); // workday hours

        const results = ["no_answer", "not_interested", "interested", "meeting_set"] as const;
        const result = results[Math.floor(Math.random() * results.length)];

        return {
            id: `c-${i}`,
            timestamp: time.toISOString(),
            agentId: agent.id,
            contactName: `Lead ${i + 1}`,
            durationSec: Math.floor(Math.random() * 300) + 30,
            result: result,
            note: i % 5 === 0 ? "Follow up needed" : undefined
        };
    })
];

export const MOCK_APPOINTMENTS: Appointment[] = [
    { id: "apt-1", datetime: new Date().toISOString(), leadName: "Wayne Enterprises", agentId: "a2", status: "scheduled" },
    { id: "apt-2", datetime: subDays(new Date(), 1).toISOString(), leadName: "Stark Industries", agentId: "a1", status: "completed", outcome: "sale" },
    { id: "apt-3", datetime: subDays(new Date(), 2).toISOString(), leadName: "Cyberdyne Systems", agentId: "a4", status: "cancelled" },
];

export const MOCK_DEALS: Deal[] = [
    { id: "d-1", leadName: "Stark Industries", agentId: "a1", amount: 15000, status: "closed", createdAt: subDays(new Date(), 2).toISOString() },
    { id: "d-2", leadName: "Umbrella Corp", agentId: "a5", amount: 8000, status: "pending", createdAt: subDays(new Date(), 5).toISOString() },
];
