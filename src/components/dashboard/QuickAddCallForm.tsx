'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/components/ui/toast';
import { useData } from '@/lib/mock';
import { parseDuration } from '@/lib/utils';
import type { CallResult, QuickAddCallFormData } from '@/lib/types';
import { Calendar, Plus } from 'lucide-react';

interface QuickAddCallFormProps {
    onAppointmentPrompt?: (contactName: string, agentId: string) => void;
}

const callResultOptions: { value: CallResult; label: string }[] = [
    { value: 'no_answer', label: 'No answer' },
    { value: 'not_interested', label: 'Not interested' },
    { value: 'interested', label: 'Interested' },
    { value: 'meeting_set', label: 'Meeting set' },
];

export function QuickAddCallForm({ onAppointmentPrompt }: QuickAddCallFormProps) {
    const { agents, addCall } = useData();
    const { addToast } = useToast();

    const [formData, setFormData] = useState<QuickAddCallFormData>({
        contactName: '',
        agentId: '',
        durationSec: 195, // 3:15 default
        result: '',
        note: '',
    });

    const [durationInput, setDurationInput] = useState('03:15');
    const [showAppointmentPrompt, setShowAppointmentPrompt] = useState(false);
    const [lastSavedData, setLastSavedData] = useState<{ contactName: string; agentId: string } | null>(null);

    const activeAgents = agents.filter((a) => a.status === 'active');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.contactName || !formData.agentId || !formData.result) {
            addToast('Please fill in all required fields', 'error');
            return;
        }

        const call = addCall({
            contactName: formData.contactName,
            agentId: formData.agentId,
            durationSec: parseDuration(durationInput),
            result: formData.result as CallResult,
            note: formData.note || undefined,
        });

        addToast('Call saved successfully!', 'success');

        // Show appointment prompt if result is meeting_set
        if (formData.result === 'meeting_set') {
            setLastSavedData({ contactName: formData.contactName, agentId: formData.agentId });
            setShowAppointmentPrompt(true);
        }

        // Reset form
        setFormData({
            contactName: '',
            agentId: '',
            durationSec: 195,
            result: '',
            note: '',
        });
        setDurationInput('03:15');
    };

    const handleCreateAppointment = () => {
        if (lastSavedData && onAppointmentPrompt) {
            onAppointmentPrompt(lastSavedData.contactName, lastSavedData.agentId);
        }
        setShowAppointmentPrompt(false);
        setLastSavedData(null);
    };

    const dismissAppointmentPrompt = () => {
        setShowAppointmentPrompt(false);
        setLastSavedData(null);
    };

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Quick Add Call</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {/* Contact Name */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-caption text-text-muted">Contact</label>
                        <Input
                            placeholder="Contact name"
                            value={formData.contactName}
                            onChange={(e) =>
                                setFormData((prev) => ({ ...prev, contactName: e.target.value }))
                            }
                        />
                    </div>

                    {/* Sales Rep */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-caption text-text-muted">Sales Rep</label>
                        <Select
                            value={formData.agentId}
                            onChange={(e) =>
                                setFormData((prev) => ({ ...prev, agentId: e.target.value }))
                            }
                        >
                            <option value="">Select rep</option>
                            {activeAgents.map((agent) => (
                                <option key={agent.id} value={agent.id}>
                                    {agent.name}
                                </option>
                            ))}
                        </Select>
                    </div>

                    {/* Duration */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-caption text-text-muted">Duration (mm:ss)</label>
                        <Input
                            placeholder="03:15"
                            value={durationInput}
                            onChange={(e) => setDurationInput(e.target.value)}
                            pattern="[0-9]{2}:[0-9]{2}"
                        />
                    </div>

                    {/* Result */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-caption text-text-muted">Result</label>
                        <RadioGroup
                            value={formData.result}
                            onValueChange={(value) =>
                                setFormData((prev) => ({ ...prev, result: value as CallResult | '' }))
                            }
                            className="grid grid-cols-2 gap-2"
                        >
                            {callResultOptions.map((option) => (
                                <RadioGroupItem
                                    key={option.value}
                                    value={option.value}
                                    label={option.label}
                                />
                            ))}
                        </RadioGroup>
                    </div>

                    {/* Note */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-caption text-text-muted">Note</label>
                        <Textarea
                            placeholder="Add a note"
                            value={formData.note}
                            onChange={(e) =>
                                setFormData((prev) => ({ ...prev, note: e.target.value }))
                            }
                            rows={2}
                        />
                    </div>

                    {/* Submit Button */}
                    <Button type="submit" className="w-full mt-2">
                        <Plus className="h-4 w-4" />
                        Save Call
                    </Button>

                    {/* Appointment Prompt */}
                    {showAppointmentPrompt && (
                        <div className="mt-2 p-3 rounded-card bg-brand-lime-glow border border-brand-lime/30">
                            <p className="text-sm text-text-primary mb-3">
                                Meeting set! Create an appointment now?
                            </p>
                            <div className="flex gap-2">
                                <Button
                                    type="button"
                                    size="sm"
                                    onClick={handleCreateAppointment}
                                    className="flex-1"
                                >
                                    <Calendar className="h-4 w-4" />
                                    Create Appointment
                                </Button>
                                <Button
                                    type="button"
                                    variant="secondary"
                                    size="sm"
                                    onClick={dismissAppointmentPrompt}
                                >
                                    Skip
                                </Button>
                            </div>
                        </div>
                    )}
                </form>
            </CardContent>
        </Card>
    );
}
