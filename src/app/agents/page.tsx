'use client';

import { useData } from '@/lib/mock';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { formatDate } from '@/lib/utils';
import { Plus, Filter } from 'lucide-react';
import { useMemo } from 'react';

export default function AgentsPage() {
    const { agents, calls } = useData();

    // Calculate calls today per agent
    const callsTodayByAgent = useMemo(() => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const todayEnd = new Date(today);
        todayEnd.setDate(todayEnd.getDate() + 1);

        const counts: Record<string, number> = {};
        calls.forEach((call) => {
            const callDate = new Date(call.timestamp);
            if (callDate >= today && callDate < todayEnd) {
                counts[call.agentId] = (counts[call.agentId] || 0) + 1;
            }
        });
        return counts;
    }, [calls]);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-h1 text-text-primary">Agents</h1>
                    <p className="text-body text-text-muted mt-1">
                        Manage sales reps and view performance
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="secondary" size="sm">
                        <Filter className="h-4 w-4" />
                        Filters
                    </Button>
                    <Button size="sm">
                        <Plus className="h-4 w-4" />
                        Add Agent
                    </Button>
                </div>
            </div>

            {/* Agents Table */}
            <Card>
                <CardHeader>
                    <CardTitle>All Agents ({agents.length})</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-border-default">
                                    <th className="px-4 py-3 text-left text-caption font-medium text-text-muted">
                                        Sales Rep
                                    </th>
                                    <th className="px-4 py-3 text-left text-caption font-medium text-text-muted">
                                        Email
                                    </th>
                                    <th className="px-4 py-3 text-left text-caption font-medium text-text-muted">
                                        Status
                                    </th>
                                    <th className="px-4 py-3 text-left text-caption font-medium text-text-muted">
                                        Hire Date
                                    </th>
                                    <th className="px-4 py-3 text-right text-caption font-medium text-text-muted">
                                        Calls (Today)
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {agents.map((agent) => (
                                    <tr
                                        key={agent.id}
                                        className="border-b border-border-default last:border-0 transition-colors hover:bg-brand-lime-glow/30 cursor-pointer"
                                    >
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-3">
                                                <Avatar
                                                    fallback={agent.name}
                                                    src={agent.avatarUrl}
                                                    size="sm"
                                                />
                                                <span className="text-sm font-medium text-text-primary">
                                                    {agent.name}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-sm text-text-secondary">
                                            {agent.email}
                                        </td>
                                        <td className="px-4 py-3">
                                            <Badge
                                                variant={agent.status === 'active' ? 'success' : 'default'}
                                            >
                                                {agent.status}
                                            </Badge>
                                        </td>
                                        <td className="px-4 py-3 text-sm text-text-muted">
                                            {formatDate(agent.hireDate)}
                                        </td>
                                        <td className="px-4 py-3 text-right text-sm font-medium text-text-primary">
                                            {callsTodayByAgent[agent.id] || 0}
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
