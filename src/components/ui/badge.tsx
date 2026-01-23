import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
    'inline-flex items-center rounded-pill px-2.5 py-0.5 text-xs font-medium transition-colors',
    {
        variants: {
            variant: {
                default: 'bg-white/[0.08] text-text-secondary',
                success: 'bg-semantic-success/15 text-semantic-success',
                warning: 'bg-semantic-warning/15 text-semantic-warning',
                danger: 'bg-semantic-danger/15 text-semantic-danger',
                info: 'bg-semantic-info/15 text-semantic-info',
                lime: 'bg-brand-lime-glow text-brand-lime',
                // Call result variants
                no_answer: 'bg-white/[0.08] text-text-secondary',
                not_interested: 'bg-semantic-danger/15 text-semantic-danger',
                interested: 'bg-semantic-warning/15 text-semantic-warning',
                meeting_set: 'bg-brand-lime-glow text-brand-lime',
                // Appointment status variants
                scheduled: 'bg-semantic-info/15 text-semantic-info',
                completed: 'bg-semantic-success/15 text-semantic-success',
                no_show: 'bg-semantic-warning/15 text-semantic-warning',
                cancelled: 'bg-semantic-danger/15 text-semantic-danger',
                // Deal status
                pending: 'bg-semantic-warning/15 text-semantic-warning',
                closed: 'bg-semantic-success/15 text-semantic-success',
                lost: 'bg-semantic-danger/15 text-semantic-danger',
            },
        },
        defaultVariants: {
            variant: 'default',
        },
    }
);

export interface BadgeProps
    extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> { }

function Badge({ className, variant, ...props }: BadgeProps) {
    return (
        <div className={cn(badgeVariants({ variant }), className)} {...props} />
    );
}

export { Badge, badgeVariants };
