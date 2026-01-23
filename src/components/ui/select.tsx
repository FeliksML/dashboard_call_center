import * as React from 'react';
import { cn } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';

export interface SelectProps
    extends React.SelectHTMLAttributes<HTMLSelectElement> {
    error?: boolean;
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
    ({ className, children, error, ...props }, ref) => {
        return (
            <div className="relative">
                <select
                    className={cn(
                        'flex h-10 w-full appearance-none rounded-input border bg-white/[0.04] px-3 py-2 pr-10 text-sm text-text-primary transition-all duration-180',
                        'focus-visible:outline-none focus-visible:ring-0 focus-visible:border-border-focus focus-visible:bg-white/[0.06]',
                        'disabled:cursor-not-allowed disabled:opacity-50',
                        error
                            ? 'border-semantic-danger'
                            : 'border-border-default hover:border-border-strong',
                        className
                    )}
                    ref={ref}
                    {...props}
                >
                    {children}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
            </div>
        );
    }
);
Select.displayName = 'Select';

export { Select };
