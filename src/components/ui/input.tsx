import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps
    extends React.InputHTMLAttributes<HTMLInputElement> {
    error?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, error, ...props }, ref) => {
        return (
            <input
                type={type}
                className={cn(
                    'flex h-10 w-full rounded-input border bg-white/[0.04] px-3 py-2 text-sm text-text-primary placeholder:text-text-muted transition-all duration-180',
                    'focus-visible:outline-none focus-visible:ring-0 focus-visible:border-border-focus focus-visible:bg-white/[0.06]',
                    'disabled:cursor-not-allowed disabled:opacity-50',
                    error
                        ? 'border-semantic-danger'
                        : 'border-border-default hover:border-border-strong',
                    className
                )}
                ref={ref}
                {...props}
            />
        );
    }
);
Input.displayName = 'Input';

export { Input };
