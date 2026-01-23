'use client';

import { useData } from '@/lib/mock';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatDateTime, formatDuration } from '@/lib/utils';
import { Plus, Filter } from 'lucide-react';

export default function CallsPage() {
    const { calls, agents } = useData();

    const getAgentName = (agentId: string) => {
        const agent = agents.find((a) => a.id === agentId);
        return agent?.name || 'Unknown';
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-h1 text-text-primary">Calls</h1>
                    <p className="text-body text-text-muted mt-1">
                        Full call log and history
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="secondary" size="sm">
                        <Filter className="h-4 w-4" />
                        Filters
                    </Button>
                    <Button size="sm">
                        <Plus className="h-4 w-4" />
                        Add Call
                    </Button>
                </div>
            </div>

            {/* Calls Table */}
            <Card>
                <CardHeader>
                    <CardTitle>All Calls ({calls.length})</CardTitle>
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
                                        Sales Rep
                                    </th>
                                    <th className="px-4 py-3 text-left text-caption font-medium text-text-muted">
                                        Contact
                                    </th>
                                    <th className="px-4 py-3 text-right text-caption font-medium text-text-muted">
                                        Duration
                                    </th>
                                    <th className="px-4 py-3 text-left text-caption font-medium text-text-muted">
                                        Result
                                    </th>
                                    <th className="px-4 py-3 text-left text-caption font-medium text-text-muted">
                                        Note
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {calls.slice(0, 20).map((call) => (
                                    <tr
                                        key={call.id}
                                        className="border-b border-border-default last:border-0 transition-colors hover:bg-brand-lime-glow/30 cursor-pointer"
                                    >
                                        <td className="px-4 py-3 text-sm text-text-primary">
                                            {formatDateTime(call.timestamp)}
                                        </td>
                                        <td className="px-4 py-3 text-sm text-text-secondary">
                                            {getAgentName(call.agentId)}
                                        </td>
                                        <td className="px-4 py-3 text-sm text-text-primary">
                                            {call.contactName}
                                        </td>
                                        <td className="px-4 py-3 text-right text-sm font-mono text-text-secondary">
                                            {formatDuration(call.durationSec)}
                                        </td>
                                        <td className="px-4 py-3">
                                            <Badge variant={call.result}>
                                                {call.result.replace('_', ' ')}
                                            </Badge>
                                        </td>
                                        <td className="px-4 py-3 text-sm text-text-muted max-w-[200px] truncate">
                                            {call.note || '—'}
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
