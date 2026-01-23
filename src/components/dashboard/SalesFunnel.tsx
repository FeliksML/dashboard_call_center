import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import type { FunnelData } from '@/lib/types';
import { Phone, Calendar, Coins, CheckCircle } from 'lucide-react';

interface SalesFunnelProps {
    data: FunnelData;
}

interface StageConfig {
    key: keyof FunnelData;
    label: string;
    icon: typeof Phone;
    isCurrency?: boolean;
}

const stages: StageConfig[] = [
    { key: 'calls', label: 'Calls', icon: Phone },
    { key: 'appointments', label: 'Appointments', icon: Calendar },
    { key: 'deals', label: 'Deals', icon: Coins },
    { key: 'closedRevenue', label: 'Closed', icon: CheckCircle, isCurrency: true },
];

export function SalesFunnel({ data }: SalesFunnelProps) {
    const maxValue = data.calls || 1;

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Sales Funnel</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col gap-3">
                    {stages.map((stage, index) => {
                        const value = data[stage.key];
                        const displayValue = stage.isCurrency
                            ? formatCurrency(value)
                            : value.toString();

                        // Calculate width percentage (revenue uses a different scale)
                        const widthPercent = stage.isCurrency
                            ? 100 // Full width for revenue
                            : Math.max(20, (value / maxValue) * 100);

                        const Icon = stage.icon;

                        return (
                            <div key={stage.key} className="flex flex-col gap-1.5">
                                <div className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-2 text-text-secondary">
                                        <Icon className="h-4 w-4" />
                                        <span>{stage.label}</span>
                                    </div>
                                    <span className="font-medium text-text-primary">
                                        {displayValue}
                                    </span>
                                </div>
                                <div className="h-8 w-full overflow-hidden rounded-button bg-white/[0.04]">
                                    <div
                                        className="h-full rounded-button transition-all duration-500"
                                        style={{
                                            width: `${widthPercent}%`,
                                            background: `linear-gradient(90deg, rgba(196, 255, 56, ${0.3 - index * 0.05}) 0%, rgba(196, 255, 56, ${0.15 - index * 0.03}) 100%)`,
                                            borderRight: `3px solid rgba(196, 255, 56, ${0.8 - index * 0.15})`,
                                        }}
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
