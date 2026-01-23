import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDateTime, formatDuration } from '@/lib/utils';
import type { Call, Agent } from '@/lib/types';

interface RecentCallsTableProps {
    calls: Call[];
    agents: Agent[];
}

export function RecentCallsTable({ calls, agents }: RecentCallsTableProps) {
    const getAgentName = (agentId: string) => {
        const agent = agents.find((a) => a.id === agentId);
        return agent?.name || 'Unknown';
    };

    // Show only the 5 most recent calls
    const recentCalls = calls.slice(0, 5);

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Recent Calls</CardTitle>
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
                                <th className="px-4 py-3 text-right text-caption font-medium text-text-muted">
                                    Duration
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentCalls.map((call) => (
                                <tr
                                    key={call.id}
                                    className="border-b border-border-default last:border-0 transition-colors hover:bg-brand-lime-glow/30 cursor-pointer"
                                >
                                    <td className="px-4 py-3">
                                        <div className="flex flex-col gap-0.5">
                                            <span className="text-sm text-text-primary">
                                                {formatDateTime(call.timestamp)}
                                            </span>
                                            <Badge variant={call.result} className="w-fit">
                                                {call.result.replace('_', ' ')}
                                            </Badge>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-sm text-text-secondary">
                                        {getAgentName(call.agentId)}
                                    </td>
                                    <td className="px-4 py-3 text-right text-sm font-mono text-text-secondary">
                                        {formatDuration(call.durationSec)}
                                    </td>
                                </tr>
                            ))}
                            {recentCalls.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={3}
                                        className="px-4 py-8 text-center text-sm text-text-muted"
                                    >
                                        No calls yet. Add your first call!
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    );
}
