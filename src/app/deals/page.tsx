'use client';

import { useData } from '@/lib/mock';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatDateTime, formatCurrency } from '@/lib/utils';
import { Plus, Filter } from 'lucide-react';

export default function DealsPage() {
    const { deals, agents } = useData();

    const getAgentName = (agentId: string) => {
        const agent = agents.find((a) => a.id === agentId);
        return agent?.name || 'Unknown';
    };

    const totalRevenue = deals
        .filter((d) => d.status === 'closed')
        .reduce((sum, d) => sum + d.amount, 0);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-h1 text-text-primary">Deals</h1>
                    <p className="text-body text-text-muted mt-1">
                        Pipeline deals and status updates • Total closed:{' '}
                        <span className="text-brand-lime font-semibold">
                            {formatCurrency(totalRevenue)}
                        </span>
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="secondary" size="sm">
                        <Filter className="h-4 w-4" />
                        Filters
                    </Button>
                    <Button size="sm">
                        <Plus className="h-4 w-4" />
                        Add Deal
                    </Button>
                </div>
            </div>

            {/* Deals Table */}
            <Card>
                <CardHeader>
                    <CardTitle>All Deals ({deals.length})</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-border-default">
                                    <th className="px-4 py-3 text-left text-caption font-medium text-text-muted">
                                        Lead
                                    </th>
                                    <th className="px-4 py-3 text-left text-caption font-medium text-text-muted">
                                        Sales Rep
                                    </th>
                                    <th className="px-4 py-3 text-right text-caption font-medium text-text-muted">
                                        Amount
                                    </th>
                                    <th className="px-4 py-3 text-left text-caption font-medium text-text-muted">
                                        Status
                                    </th>
                                    <th className="px-4 py-3 text-left text-caption font-medium text-text-muted">
                                        Created
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {deals.map((deal) => (
                                    <tr
                                        key={deal.id}
                                        className="border-b border-border-default last:border-0 transition-colors hover:bg-brand-lime-glow/30 cursor-pointer"
                                    >
                                        <td className="px-4 py-3 text-sm text-text-primary">
                                            {deal.leadName}
                                        </td>
                                        <td className="px-4 py-3 text-sm text-text-secondary">
                                            {getAgentName(deal.agentId)}
                                        </td>
                                        <td className="px-4 py-3 text-right text-sm font-medium text-brand-lime">
                                            {formatCurrency(deal.amount)}
                                        </td>
                                        <td className="px-4 py-3">
                                            <Badge variant={deal.status}>{deal.status}</Badge>
                                        </td>
                                        <td className="px-4 py-3 text-sm text-text-muted">
                                            {formatDateTime(deal.createdAt)}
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
