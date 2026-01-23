'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import type { Agent, Call, Appointment, Deal } from './types';
import { generateId } from './utils';

// ============================================
// SEED DATA - Static to avoid hydration mismatch
// ============================================

const seedAgents: Agent[] = [
    {
        id: 'agent-1',
        name: 'Sarah Chen',
        email: 'sarah.chen@company.com',
        phone: '(555) 123-4567',
        status: 'active',
        hireDate: '2023-03-15',
        avatarUrl: undefined,
    },
    {
        id: 'agent-2',
        name: 'Marcus Johnson',
        email: 'marcus.j@company.com',
        phone: '(555) 234-5678',
        status: 'active',
        hireDate: '2023-06-01',
        avatarUrl: undefined,
    },
    {
        id: 'agent-3',
        name: 'Emily Rodriguez',
        email: 'emily.r@company.com',
        phone: '(555) 345-6789',
        status: 'active',
        hireDate: '2023-08-20',
        avatarUrl: undefined,
    },
    {
        id: 'agent-4',
        name: 'David Kim',
        email: 'david.kim@company.com',
        phone: '(555) 456-7890',
        status: 'active',
        hireDate: '2024-01-10',
        avatarUrl: undefined,
    },
    {
        id: 'agent-5',
        name: 'Jessica Thompson',
        email: 'jessica.t@company.com',
        phone: '(555) 567-8901',
        status: 'inactive',
        hireDate: '2022-11-05',
        avatarUrl: undefined,
    },
];

// Static call data - deterministic to avoid hydration issues
const initialCalls: Call[] = [
    // Today's calls
    { id: 'call-0-0', timestamp: '2026-01-13T14:30:00.000Z', agentId: 'agent-1', contactName: 'John Smith', contactPhone: '(555) 234-5678', durationSec: 185, result: 'meeting_set', note: 'Scheduled follow-up meeting' },
    { id: 'call-0-1', timestamp: '2026-01-13T13:45:00.000Z', agentId: 'agent-2', contactName: 'Alice Brown', contactPhone: '(555) 345-6789', durationSec: 120, result: 'interested' },
    { id: 'call-0-2', timestamp: '2026-01-13T12:20:00.000Z', agentId: 'agent-3', contactName: 'Bob Wilson', contactPhone: '(555) 456-7890', durationSec: 95, result: 'not_interested' },
    { id: 'call-0-3', timestamp: '2026-01-13T11:15:00.000Z', agentId: 'agent-1', contactName: 'Carol Davis', contactPhone: '(555) 567-8901', durationSec: 210, result: 'meeting_set', note: 'Scheduled follow-up meeting' },
    { id: 'call-0-4', timestamp: '2026-01-13T10:30:00.000Z', agentId: 'agent-4', contactName: 'Dan Miller', contactPhone: '(555) 678-9012', durationSec: 65, result: 'no_answer' },
    { id: 'call-0-5', timestamp: '2026-01-13T09:45:00.000Z', agentId: 'agent-2', contactName: 'Eve Taylor', contactPhone: '(555) 789-0123', durationSec: 145, result: 'interested' },
    { id: 'call-0-6', timestamp: '2026-01-13T09:15:00.000Z', agentId: 'agent-3', contactName: 'Frank White', contactPhone: '(555) 890-1234', durationSec: 180, result: 'meeting_set', note: 'Scheduled follow-up meeting' },
    // Yesterday's calls
    { id: 'call-1-0', timestamp: '2026-01-12T16:00:00.000Z', agentId: 'agent-1', contactName: 'Grace Lee', contactPhone: '(555) 901-2345', durationSec: 200, result: 'meeting_set', note: 'Scheduled follow-up meeting' },
    { id: 'call-1-1', timestamp: '2026-01-12T15:30:00.000Z', agentId: 'agent-4', contactName: 'Henry Martin', contactPhone: '(555) 012-3456', durationSec: 75, result: 'no_answer' },
    { id: 'call-1-2', timestamp: '2026-01-12T14:45:00.000Z', agentId: 'agent-2', contactName: 'Ivy Clark', contactPhone: '(555) 123-4567', durationSec: 160, result: 'interested' },
    { id: 'call-1-3', timestamp: '2026-01-12T13:20:00.000Z', agentId: 'agent-3', contactName: 'Jack Robinson', contactPhone: '(555) 234-5678', durationSec: 130, result: 'not_interested' },
    { id: 'call-1-4', timestamp: '2026-01-12T12:00:00.000Z', agentId: 'agent-1', contactName: 'Kate Adams', contactPhone: '(555) 345-6789', durationSec: 195, result: 'meeting_set', note: 'Scheduled follow-up meeting' },
    { id: 'call-1-5', timestamp: '2026-01-12T11:15:00.000Z', agentId: 'agent-4', contactName: 'Leo Harris', contactPhone: '(555) 456-7890', durationSec: 85, result: 'interested' },
    { id: 'call-1-6', timestamp: '2026-01-12T10:30:00.000Z', agentId: 'agent-2', contactName: 'Mia Scott', contactPhone: '(555) 567-8901', durationSec: 110, result: 'no_answer' },
    { id: 'call-1-7', timestamp: '2026-01-12T09:45:00.000Z', agentId: 'agent-3', contactName: 'Nick Young', contactPhone: '(555) 678-9012', durationSec: 175, result: 'meeting_set', note: 'Scheduled follow-up meeting' },
    // 2 days ago
    { id: 'call-2-0', timestamp: '2026-01-11T15:30:00.000Z', agentId: 'agent-1', contactName: 'Oscar Brown', contactPhone: '(555) 789-0123', durationSec: 155, result: 'interested' },
    { id: 'call-2-1', timestamp: '2026-01-11T14:00:00.000Z', agentId: 'agent-2', contactName: 'Paula White', contactPhone: '(555) 890-1234', durationSec: 220, result: 'meeting_set', note: 'Scheduled follow-up meeting' },
    { id: 'call-2-2', timestamp: '2026-01-11T13:15:00.000Z', agentId: 'agent-4', contactName: 'Quinn Davis', contactPhone: '(555) 901-2345', durationSec: 90, result: 'no_answer' },
    { id: 'call-2-3', timestamp: '2026-01-11T12:30:00.000Z', agentId: 'agent-3', contactName: 'Rachel Green', contactPhone: '(555) 012-3456', durationSec: 140, result: 'not_interested' },
    { id: 'call-2-4', timestamp: '2026-01-11T11:00:00.000Z', agentId: 'agent-1', contactName: 'Steve Miller', contactPhone: '(555) 123-4567', durationSec: 185, result: 'meeting_set', note: 'Scheduled follow-up meeting' },
    { id: 'call-2-5', timestamp: '2026-01-11T10:15:00.000Z', agentId: 'agent-2', contactName: 'Tina Taylor', contactPhone: '(555) 234-5678', durationSec: 105, result: 'interested' },
    // 3 days ago
    { id: 'call-3-0', timestamp: '2026-01-10T16:00:00.000Z', agentId: 'agent-3', contactName: 'Uma Wilson', contactPhone: '(555) 345-6789', durationSec: 170, result: 'meeting_set', note: 'Scheduled follow-up meeting' },
    { id: 'call-3-1', timestamp: '2026-01-10T15:15:00.000Z', agentId: 'agent-4', contactName: 'Victor Lee', contactPhone: '(555) 456-7890', durationSec: 80, result: 'no_answer' },
    { id: 'call-3-2', timestamp: '2026-01-10T14:30:00.000Z', agentId: 'agent-1', contactName: 'Wendy Clark', contactPhone: '(555) 567-8901', durationSec: 200, result: 'interested' },
    { id: 'call-3-3', timestamp: '2026-01-10T13:00:00.000Z', agentId: 'agent-2', contactName: 'Xavier Adams', contactPhone: '(555) 678-9012', durationSec: 125, result: 'not_interested' },
    { id: 'call-3-4', timestamp: '2026-01-10T11:45:00.000Z', agentId: 'agent-3', contactName: 'Yolanda Harris', contactPhone: '(555) 789-0123', durationSec: 190, result: 'meeting_set', note: 'Scheduled follow-up meeting' },
    { id: 'call-3-5', timestamp: '2026-01-10T10:30:00.000Z', agentId: 'agent-4', contactName: 'Zach Scott', contactPhone: '(555) 890-1234', durationSec: 115, result: 'interested' },
    // 4 days ago
    { id: 'call-4-0', timestamp: '2026-01-09T15:30:00.000Z', agentId: 'agent-1', contactName: 'Amy Young', contactPhone: '(555) 901-2345', durationSec: 165, result: 'meeting_set', note: 'Scheduled follow-up meeting' },
    { id: 'call-4-1', timestamp: '2026-01-09T14:00:00.000Z', agentId: 'agent-2', contactName: 'Brian Brown', contactPhone: '(555) 012-3456', durationSec: 95, result: 'no_answer' },
    { id: 'call-4-2', timestamp: '2026-01-09T13:15:00.000Z', agentId: 'agent-3', contactName: 'Cindy White', contactPhone: '(555) 123-4567', durationSec: 180, result: 'interested' },
    { id: 'call-4-3', timestamp: '2026-01-09T12:00:00.000Z', agentId: 'agent-4', contactName: 'Derek Davis', contactPhone: '(555) 234-5678', durationSec: 135, result: 'not_interested' },
    { id: 'call-4-4', timestamp: '2026-01-09T11:00:00.000Z', agentId: 'agent-1', contactName: 'Elena Green', contactPhone: '(555) 345-6789', durationSec: 210, result: 'meeting_set', note: 'Scheduled follow-up meeting' },
    // 5 days ago
    { id: 'call-5-0', timestamp: '2026-01-08T16:00:00.000Z', agentId: 'agent-2', contactName: 'Fred Miller', contactPhone: '(555) 456-7890', durationSec: 145, result: 'interested' },
    { id: 'call-5-1', timestamp: '2026-01-08T15:00:00.000Z', agentId: 'agent-3', contactName: 'Gina Taylor', contactPhone: '(555) 567-8901', durationSec: 175, result: 'meeting_set', note: 'Scheduled follow-up meeting' },
    { id: 'call-5-2', timestamp: '2026-01-08T14:15:00.000Z', agentId: 'agent-4', contactName: 'Hank Wilson', contactPhone: '(555) 678-9012', durationSec: 70, result: 'no_answer' },
    { id: 'call-5-3', timestamp: '2026-01-08T13:00:00.000Z', agentId: 'agent-1', contactName: 'Iris Lee', contactPhone: '(555) 789-0123', durationSec: 195, result: 'meeting_set', note: 'Scheduled follow-up meeting' },
    { id: 'call-5-4', timestamp: '2026-01-08T11:45:00.000Z', agentId: 'agent-2', contactName: 'Jake Clark', contactPhone: '(555) 890-1234', durationSec: 120, result: 'not_interested' },
    // 6 days ago
    { id: 'call-6-0', timestamp: '2026-01-07T15:30:00.000Z', agentId: 'agent-3', contactName: 'Kelly Adams', contactPhone: '(555) 901-2345', durationSec: 185, result: 'meeting_set', note: 'Scheduled follow-up meeting' },
    { id: 'call-6-1', timestamp: '2026-01-07T14:00:00.000Z', agentId: 'agent-4', contactName: 'Larry Harris', contactPhone: '(555) 012-3456', durationSec: 100, result: 'interested' },
    { id: 'call-6-2', timestamp: '2026-01-07T13:00:00.000Z', agentId: 'agent-1', contactName: 'Monica Scott', contactPhone: '(555) 123-4567', durationSec: 155, result: 'no_answer' },
    { id: 'call-6-3', timestamp: '2026-01-07T11:30:00.000Z', agentId: 'agent-2', contactName: 'Nathan Young', contactPhone: '(555) 234-5678', durationSec: 205, result: 'meeting_set', note: 'Scheduled follow-up meeting' },
];

// Static appointments data
const initialAppointments: Appointment[] = [
    { id: 'appt-0', datetime: '2026-01-15T14:00:00.000Z', leadName: 'John Smith', agentId: 'agent-1', status: 'scheduled', outcome: null, dealId: null, notes: undefined },
    { id: 'appt-1', datetime: '2026-01-16T10:00:00.000Z', leadName: 'Carol Davis', agentId: 'agent-1', status: 'scheduled', outcome: null, dealId: null, notes: undefined },
    { id: 'appt-2', datetime: '2026-01-14T15:00:00.000Z', leadName: 'Frank White', agentId: 'agent-3', status: 'completed', outcome: 'sale', dealId: 'deal-0', notes: 'Meeting completed' },
    { id: 'appt-3', datetime: '2026-01-13T11:00:00.000Z', leadName: 'Grace Lee', agentId: 'agent-1', status: 'completed', outcome: 'sale', dealId: 'deal-1', notes: 'Meeting completed' },
    { id: 'appt-4', datetime: '2026-01-12T14:00:00.000Z', leadName: 'Kate Adams', agentId: 'agent-1', status: 'completed', outcome: 'rejected', dealId: null, notes: 'Meeting completed' },
    { id: 'appt-5', datetime: '2026-01-11T16:00:00.000Z', leadName: 'Nick Young', agentId: 'agent-3', status: 'completed', outcome: 'sale', dealId: 'deal-2', notes: 'Meeting completed' },
    { id: 'appt-6', datetime: '2026-01-10T10:00:00.000Z', leadName: 'Paula White', agentId: 'agent-2', status: 'completed', outcome: 'rejected', dealId: null, notes: 'Meeting completed' },
    { id: 'appt-7', datetime: '2026-01-09T15:00:00.000Z', leadName: 'Steve Miller', agentId: 'agent-1', status: 'completed', outcome: 'sale', dealId: 'deal-3', notes: 'Meeting completed' },
    { id: 'appt-8', datetime: '2026-01-08T11:00:00.000Z', leadName: 'Uma Wilson', agentId: 'agent-3', status: 'no_show', outcome: null, dealId: null, notes: 'No show' },
    { id: 'appt-9', datetime: '2026-01-07T14:00:00.000Z', leadName: 'Yolanda Harris', agentId: 'agent-3', status: 'completed', outcome: 'sale', dealId: 'deal-4', notes: 'Meeting completed' },
];

// Static deals data
const initialDeals: Deal[] = [
    { id: 'deal-0', leadName: 'Frank White', agentId: 'agent-3', amount: 350000, status: 'closed', createdAt: '2026-01-14T15:00:00.000Z' },
    { id: 'deal-1', leadName: 'Grace Lee', agentId: 'agent-1', amount: 520000, status: 'closed', createdAt: '2026-01-13T11:00:00.000Z' },
    { id: 'deal-2', leadName: 'Nick Young', agentId: 'agent-3', amount: 280000, status: 'closed', createdAt: '2026-01-11T16:00:00.000Z' },
    { id: 'deal-3', leadName: 'Steve Miller', agentId: 'agent-1', amount: 410000, status: 'pending', createdAt: '2026-01-09T15:00:00.000Z' },
    { id: 'deal-4', leadName: 'Yolanda Harris', agentId: 'agent-3', amount: 195000, status: 'closed', createdAt: '2026-01-07T14:00:00.000Z' },
];

// ============================================
// CONTEXT
// ============================================

interface DataContextType {
    agents: Agent[];
    calls: Call[];
    appointments: Appointment[];
    deals: Deal[];
    addCall: (call: Omit<Call, 'id' | 'timestamp'>) => Call;
    addAppointment: (appointment: Omit<Appointment, 'id'>) => Appointment;
}

const DataContext = createContext<DataContextType | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
    const [agents] = useState<Agent[]>(seedAgents);
    const [calls, setCalls] = useState<Call[]>(initialCalls);
    const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
    const [deals] = useState<Deal[]>(initialDeals);

    const addCall = useCallback((callData: Omit<Call, 'id' | 'timestamp'>): Call => {
        const newCall: Call = {
            ...callData,
            id: generateId(),
            timestamp: new Date().toISOString(),
        };
        setCalls(prev => [newCall, ...prev]);
        return newCall;
    }, []);

    const addAppointment = useCallback((appointmentData: Omit<Appointment, 'id'>): Appointment => {
        const newAppointment: Appointment = {
            ...appointmentData,
            id: generateId(),
        };
        setAppointments(prev => [newAppointment, ...prev]);
        return newAppointment;
    }, []);

    return (
        <DataContext.Provider value={{ agents, calls, appointments, deals, addCall, addAppointment }}>
            {children}
        </DataContext.Provider>
    );
}

export function useData(): DataContextType {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
}

// Export seed data for SSR/initial render
export { seedAgents, initialCalls, initialAppointments, initialDeals };
