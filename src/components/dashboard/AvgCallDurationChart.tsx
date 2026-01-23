'use client';

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import type { DurationByDayData } from '@/lib/types';

interface AvgCallDurationChartProps {
    data: DurationByDayData[];
}

export function AvgCallDurationChart({ data }: AvgCallDurationChartProps) {
    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Avg. Call Duration</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[240px] min-h-[200px]">
                    <ResponsiveContainer width="100%" height="100%" minWidth={200} minHeight={200}>
                        <LineChart
                            data={data}
                            margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
                        >
                            <CartesianGrid
                                strokeDasharray="3 3"
                                stroke="rgba(255, 255, 255, 0.08)"
                                vertical={false}
                            />
                            <XAxis
                                dataKey="day"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: 'rgba(255, 255, 255, 0.52)', fontSize: 12 }}
                                dy={10}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: 'rgba(255, 255, 255, 0.52)', fontSize: 12 }}
                                dx={-10}
                                tickFormatter={(value) => `${value}m`}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#11151B',
                                    border: '1px solid rgba(255, 255, 255, 0.08)',
                                    borderRadius: '12px',
                                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.45)',
                                }}
                                labelStyle={{ color: 'rgba(255, 255, 255, 0.70)' }}
                                itemStyle={{ color: '#C4FF38' }}
                                formatter={(value) => {
                                    const numValue = typeof value === 'number' ? value : 0;
                                    return [`${numValue.toFixed(1)} min`, 'Avg Duration'];
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="avgMinutes"
                                stroke="#C4FF38"
                                strokeWidth={2}
                                dot={{ fill: '#C4FF38', strokeWidth: 0, r: 4 }}
                                activeDot={{ fill: '#C4FF38', strokeWidth: 0, r: 6 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
