'use client';

import { useData } from '@/lib/mock';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatDateTime } from '@/lib/utils';
import { Plus, Filter } from 'lucide-react';

export default function AppointmentsPage() {
    const { appointments, agents } = useData();

    const getAgentName = (agentId: string) => {
        const agent = agents.find((a) => a.id === agentId);
        return agent?.name || 'Unknown';
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-h1 text-text-primary">Appointments</h1>
                    <p className="text-body text-text-muted mt-1">
                        Manage meetings, statuses, and outcomes
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="secondary" size="sm">
                        <Filter className="h-4 w-4" />
                        Filters
                    </Button>
                    <Button size="sm">
                        <Plus className="h-4 w-4" />
                        Add Appointment
                    </Button>
                </div>
            </div>

            {/* Appointments Table */}
            <Card>
                <CardHeader>
                    <CardTitle>All Appointments ({appointments.length})</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-border-default">
                                    <th className="px-4 py-3 text-left text-caption font-medium text-text-muted">
                                        Date / Time
                                    </th>
                                    <th className="px-4 py-3 text-left text-caption font-medium text-text-muted">
                                        Lead
                                    </th>
                                    <th className="px-4 py-3 text-left text-caption font-medium text-text-muted">
                                        Sales Rep
                                    </th>
                                    <th className="px-4 py-3 text-left text-caption font-medium text-text-muted">
                                        Status
                                    </th>
                                    <th className="px-4 py-3 text-left text-caption font-medium text-text-muted">
                                        Outcome
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {appointments.map((appt) => (
                                    <tr
                                        key={appt.id}
                                        className="border-b border-border-default last:border-0 transition-colors hover:bg-brand-lime-glow/30 cursor-pointer"
                                    >
                                        <td className="px-4 py-3 text-sm text-text-primary">
                                            {formatDateTime(appt.datetime)}
                                        </td>
                                        <td className="px-4 py-3 text-sm text-text-primary">
                                            {appt.leadName}
                                        </td>
                                        <td className="px-4 py-3 text-sm text-text-secondary">
                                            {getAgentName(appt.agentId)}
                                        </td>
                                        <td className="px-4 py-3">
                                            <Badge variant={appt.status}>
                                                {appt.status.replace('_', ' ')}
                                            </Badge>
                                        </td>
                                        <td className="px-4 py-3">
                                            {appt.outcome ? (
                                                <Badge
                                                    variant={
                                                        appt.outcome === 'sale'
                                                            ? 'success'
                                                            : appt.outcome === 'rejected'
                                                                ? 'danger'
                                                                : 'warning'
                                                    }
                                                >
                                                    {appt.outcome.replace('_', ' ')}
                                                </Badge>
                                            ) : (
                                                <span className="text-sm text-text-muted">—</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
