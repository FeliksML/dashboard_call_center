import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TextareaProps
    extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    error?: boolean;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ className, error, ...props }, ref) => {
        return (
            <textarea
                className={cn(
                    'flex min-h-[80px] w-full rounded-input border bg-white/[0.04] px-3 py-2 text-sm text-text-primary placeholder:text-text-muted transition-all duration-180 resize-none',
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
Textarea.displayName = 'Textarea';

export { Textarea };
