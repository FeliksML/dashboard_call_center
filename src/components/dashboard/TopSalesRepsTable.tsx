import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';
import { formatCurrency } from '@/lib/utils';
import type { SalesRepStats } from '@/lib/types';

interface TopSalesRepsTableProps {
    data: SalesRepStats[];
}

export function TopSalesRepsTable({ data }: TopSalesRepsTableProps) {
    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Top Sales Reps</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-border-default">
                                <th className="px-4 py-3 text-left text-caption font-medium text-text-muted">
                                    Sales Rep
                                </th>
                                <th className="px-4 py-3 text-right text-caption font-medium text-text-muted">
                                    Calls
                                </th>
                                <th className="px-4 py-3 text-right text-caption font-medium text-text-muted">
                                    Appointments
                                </th>
                                <th className="px-4 py-3 text-right text-caption font-medium text-text-muted">
                                    Revenue
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((rep, index) => (
                                <tr
                                    key={rep.agent.id}
                                    className="border-b border-border-default last:border-0 transition-colors hover:bg-brand-lime-glow/30"
                                >
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-3">
                                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/[0.08] text-xs font-medium text-text-muted">
                                                {index + 1}
                                            </span>
                                            <Avatar
                                                fallback={rep.agent.name}
                                                src={rep.agent.avatarUrl}
                                                size="sm"
                                            />
                                            <span className="text-sm font-medium text-text-primary">
                                                {rep.agent.name}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-right text-sm text-text-secondary">
                                        {rep.calls}
                                    </td>
                                    <td className="px-4 py-3 text-right text-sm text-text-secondary">
                                        {rep.appointments}
                                    </td>
                                    <td className="px-4 py-3 text-right text-sm font-medium text-brand-lime">
                                        {formatCurrency(rep.revenue)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    );
}
