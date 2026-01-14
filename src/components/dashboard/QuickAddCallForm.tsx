"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { format } from "date-fns";
import { Mic, Save, Clock, CalendarPlus } from "lucide-react";
import { cn } from "@/lib/utils";
import { CallResult } from "@/lib/types";

export function QuickAddCallForm() {
    const { agents, addCall } = useStore();

    // Form State
    const [contactName, setContactName] = useState("");
    const [agentId, setAgentId] = useState("");
    const [duration, setDuration] = useState("03:15");
    const [result, setResult] = useState<CallResult | "">("");
    const [note, setNote] = useState("");

    // UI State
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMsg, setSuccessMsg] = useState("");
    const [showApptPrompt, setShowApptPrompt] = useState(false);

    // Quick Duration format helper (mm:ss to seconds)
    const parseDuration = (str: string) => {
        const [m, s] = str.split(":").map(Number);
        return (m || 0) * 60 + (s || 0);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!contactName || !agentId || !result) return;

        setIsSubmitting(true);

        // Simulate delay
        setTimeout(() => {
            const newCall = {
                id: crypto.randomUUID(),
                timestamp: new Date().toISOString(),
                agentId,
                contactName,
                durationSec: parseDuration(duration),
                result: result as CallResult,
                note
            };

            addCall(newCall);

            // Reset or Prompt
            if (result === "meeting_set") {
                setShowApptPrompt(true);
                setSuccessMsg("Call logged! Great job setting a meeting.");
            } else {
                setSuccessMsg("Call logged successfully.");
                resetForm();
            }

            setIsSubmitting(false);

            // Auto hide success unless prompt
            if (result !== "meeting_set") {
                setTimeout(() => setSuccessMsg(""), 3000);
            }
        }, 600);
    };

    const resetForm = () => {
        setContactName("");
        setResult("");
        setNote("");
        setDuration("03:15");
        setShowApptPrompt(false);
    };

    return (
        <div className="bg-app-panel border border-border rounded-2xl p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-white flex items-center gap-2">
                    <Mic className="w-4 h-4 text-brand-lime" />
                    Quick Add Call
                </h3>
                {successMsg && <span className="text-xs text-sem-success animate-pulse">{successMsg}</span>}
            </div>

            {!showApptPrompt ? (
                <form onSubmit={handleSubmit} className="flex-1 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-gray-400">Contact</label>
                            <input
                                required
                                value={contactName}
                                onChange={(e) => setContactName(e.target.value)}
                                className="w-full h-10 bg-app-bg border border-border rounded-xl px-3 text-sm text-gray-200 placeholder:text-gray-600 focus:border-brand-lime/50 focus:outline-none transition-colors"
                                placeholder="Lead Name"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-gray-400">Sales Rep</label>
                            <select
                                required
                                value={agentId}
                                onChange={(e) => setAgentId(e.target.value)}
                                className="w-full h-10 bg-app-bg border border-border rounded-xl px-3 text-sm text-gray-200 focus:border-brand-lime/50 focus:outline-none appearance-none"
                            >
                                <option value="">Select Agent</option>
                                {agents.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-xs font-medium text-gray-400">Result</label>
                        <div className="grid grid-cols-2 gap-2">
                            {["no_answer", "not_interested", "interested", "meeting_set"].map((r) => (
                                <button
                                    key={r}
                                    type="button"
                                    onClick={() => setResult(r as CallResult)}
                                    className={cn(
                                        "h-9 text-xs font-medium rounded-lg border transition-all",
                                        result === r
                                            ? "bg-brand-lime text-black border-brand-lime"
                                            : "bg-transparent border-gray-800 text-gray-400 hover:border-gray-600 hover:bg-white/5"
                                    )}
                                >
                                    {r.replace("_", " ")}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        <div className="col-span-1 space-y-1.5">
                            <label className="text-xs font-medium text-gray-400">Duration</label>
                            <div className="relative">
                                <Clock className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-500" />
                                <input
                                    value={duration}
                                    onChange={(e) => setDuration(e.target.value)}
                                    className="w-full h-10 bg-app-bg border border-border rounded-xl pl-8 pr-2 text-sm text-gray-200 focus:border-brand-lime/50 focus:outline-none text-center"
                                />
                            </div>
                        </div>
                        <div className="col-span-2 space-y-1.5">
                            <label className="text-xs font-medium text-gray-400">Note</label>
                            <input
                                value={note}
                                onChange={(e) => setNote(e.target.value)}
                                placeholder="Short summary..."
                                className="w-full h-10 bg-app-bg border border-border rounded-xl px-3 text-sm text-gray-200 focus:border-brand-lime/50 focus:outline-none"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full h-11 mt-2 bg-brand-lime hover:bg-brand-lime2 text-black font-bold rounded-xl shadow-lg shadow-brand-lime/10 flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none"
                    >
                        {isSubmitting ? "Saving..." : (
                            <>
                                <Save className="w-4 h-4" />
                                Save Call Log
                            </>
                        )}
                    </button>
                </form>
            ) : (
                <div className="flex-1 flex flex-col justify-center items-center text-center animate-accordion-down">
                    <div className="w-12 h-12 rounded-full bg-brand-lime/20 flex items-center justify-center text-brand-lime mb-3">
                        <CalendarPlus className="w-6 h-6" />
                    </div>
                    <h4 className="text-white font-bold mb-1">Meeting Scheduled!</h4>
                    <p className="text-gray-400 text-sm mb-6">Would you like to create the appointment details now?</p>

                    <div className="w-full space-y-3">
                        <button
                            className="w-full h-10 bg-brand-lime hover:bg-brand-lime2 text-black font-bold rounded-xl transition-all"
                            onClick={() => {
                                alert("For MVP, this would open the Appointment Modal. Resetting form.");
                                setSuccessMsg("");
                                resetForm();
                            }}
                        >
                            Create Appointment
                        </button>
                        <button
                            className="w-full h-10 bg-transparent border border-border text-gray-400 hover:text-white rounded-xl transition-all"
                            onClick={() => {
                                setSuccessMsg("");
                                resetForm();
                            }}
                        >
                            Skip for now
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
