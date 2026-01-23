'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useData } from '@/lib/mock';
import { useToast } from '@/components/ui/toast';
import { X, Calendar } from 'lucide-react';

interface CreateAppointmentModalProps {
    isOpen: boolean;
    onClose: () => void;
    prefillContactName?: string;
    prefillAgentId?: string;
}

export function CreateAppointmentModal({
    isOpen,
    onClose,
    prefillContactName = '',
    prefillAgentId = '',
}: CreateAppointmentModalProps) {
    const { agents, addAppointment } = useData();
    const { addToast } = useToast();

    const [leadName, setLeadName] = useState(prefillContactName);
    const [agentId, setAgentId] = useState(prefillAgentId);
    const [datetime, setDatetime] = useState('');
    const [notes, setNotes] = useState('');

    const activeAgents = agents.filter((a) => a.status === 'active');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!leadName || !agentId || !datetime) {
            addToast('Please fill in all required fields', 'error');
            return;
        }

        addAppointment({
            leadName,
            agentId,
            datetime: new Date(datetime).toISOString(),
            status: 'scheduled',
            outcome: null,
            notes: notes || undefined,
        });

        addToast('Appointment created successfully!', 'success');
        onClose();

        // Reset form
        setLeadName('');
        setAgentId('');
        setDatetime('');
        setNotes('');
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/55 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative z-10 w-full max-w-md rounded-card border border-border-default bg-bg-panel p-6 shadow-card animate-fade-in">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-button bg-brand-lime-glow">
                            <Calendar className="h-5 w-5 text-brand-lime" />
                        </div>
                        <h2 className="text-h2 text-text-primary">Create Appointment</h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="flex h-8 w-8 items-center justify-center rounded-button text-text-muted transition-colors hover:bg-white/[0.06] hover:text-text-primary"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-caption text-text-muted">Lead Name</label>
                        <Input
                            placeholder="Contact name"
                            value={leadName}
                            onChange={(e) => setLeadName(e.target.value)}
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-caption text-text-muted">Sales Rep</label>
                        <Select
                            value={agentId}
                            onChange={(e) => setAgentId(e.target.value)}
                        >
                            <option value="">Select rep</option>
                            {activeAgents.map((agent) => (
                                <option key={agent.id} value={agent.id}>
                                    {agent.name}
                                </option>
                            ))}
                        </Select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-caption text-text-muted">Date & Time</label>
                        <Input
                            type="datetime-local"
                            value={datetime}
                            onChange={(e) => setDatetime(e.target.value)}
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-caption text-text-muted">Notes (optional)</label>
                        <Textarea
                            placeholder="Add notes..."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            rows={2}
                        />
                    </div>

                    <div className="flex gap-3 mt-2">
                        <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
                            Cancel
                        </Button>
                        <Button type="submit" className="flex-1">
                            Create Appointment
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
