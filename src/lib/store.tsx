"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Agent, Call, Appointment, Deal } from "./types";
import { AGENTS, MOCK_CALLS, MOCK_APPOINTMENTS, MOCK_DEALS } from "./mock";

interface StoreContextType {
    agents: Agent[];
    calls: Call[];
    appointments: Appointment[];
    deals: Deal[];
    addCall: (call: Call) => void;
    addAppointment: (appt: Appointment) => void;
    addDeal: (deal: Deal) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
    const [agents] = useState<Agent[]>(AGENTS);
    const [calls, setCalls] = useState<Call[]>([]);
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [deals, setDeals] = useState<Deal[]>([]);

    // Load mock data on mount (simulating fetch)
    useEffect(() => {
        setCalls(MOCK_CALLS);
        setAppointments(MOCK_APPOINTMENTS);
        setDeals(MOCK_DEALS);
    }, []);

    const addCall = (call: Call) => {
        setCalls((prev) => [call, ...prev]);
    };

    const addAppointment = (appt: Appointment) => {
        setAppointments((prev) => [appt, ...prev]);
    };

    const addDeal = (deal: Deal) => {
        setDeals((prev) => [deal, ...prev]);
    };

    return (
        <StoreContext.Provider
            value={{ agents, calls, appointments, deals, addCall, addAppointment, addDeal }}
        >
            {children}
        </StoreContext.Provider>
    );
}

export function useStore() {
    const context = useContext(StoreContext);
    if (context === undefined) {
        throw new Error("useStore must be used within a StoreProvider");
    }
    return context;
}
