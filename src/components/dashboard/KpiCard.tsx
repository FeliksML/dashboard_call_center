import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface KpiCardProps {
    title: string;
    value: string;
    delta?: number; // Percentage change
    prefix?: string;
    suffix?: string;
    className?: string;
}

export function KpiCard({
    title,
    value,
    delta,
    prefix,
    suffix,
    className,
}: KpiCardProps) {
    const isPositive = delta !== undefined && delta >= 0;
    const hasDelta = delta !== undefined && delta !== 0;

    return (
        <Card className={cn('p-4', className)}>
            <div className="flex flex-col gap-2">
                <span className="text-caption text-text-muted">{title}</span>

                <div className="flex items-baseline gap-1">
                    {prefix && <span className="text-h3 text-text-muted">{prefix}</span>}
                    <span className="text-h1 text-text-primary">{value}</span>
                    {suffix && <span className="text-h3 text-text-muted">{suffix}</span>}
                </div>

                {hasDelta && (
                    <div
                        className={cn(
                            'flex items-center gap-1 text-caption',
                            isPositive ? 'text-semantic-success' : 'text-semantic-danger'
                        )}
                    >
                        {isPositive ? (
                            <TrendingUp className="h-3 w-3" />
                        ) : (
                            <TrendingDown className="h-3 w-3" />
                        )}
                        <span>
                            {isPositive ? '+' : ''}
                            {(delta * 100).toFixed(1)}%
                        </span>
                        <span className="text-text-muted">vs last period</span>
                    </div>
                )}
            </div>
        </Card>
    );
}
