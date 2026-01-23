import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
    'inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-180 ease-out-expo focus-visible:outline-none focus-visible:ring-0 disabled:pointer-events-none disabled:opacity-50',
    {
        variants: {
            variant: {
                primary:
                    'bg-brand-lime text-text-inverse hover:bg-brand-lime2 shadow-sm hover:shadow-md focus-visible:shadow-focus-glow',
                secondary:
                    'bg-white/[0.06] text-text-primary border border-border-default hover:bg-white/[0.09] focus-visible:shadow-focus-glow',
                ghost:
                    'text-text-secondary hover:text-text-primary hover:bg-white/[0.06]',
                danger:
                    'bg-semantic-danger/20 text-semantic-danger hover:bg-semantic-danger/30 focus-visible:shadow-focus-glow',
            },
            size: {
                sm: 'h-8 px-3 text-sm rounded-button',
                md: 'h-10 px-4 text-sm rounded-button',
                lg: 'h-12 px-6 text-base rounded-button',
                icon: 'h-10 w-10 rounded-button',
            },
        },
        defaultVariants: {
            variant: 'primary',
            size: 'md',
        },
    }
);

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, ...props }, ref) => {
        return (
            <button
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        );
    }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
