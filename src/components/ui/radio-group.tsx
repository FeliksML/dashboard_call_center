'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

interface RadioGroupProps {
    value: string;
    onValueChange: (value: string) => void;
    children: React.ReactNode;
    className?: string;
}

interface RadioGroupContextType {
    value: string;
    onValueChange: (value: string) => void;
}

const RadioGroupContext = React.createContext<RadioGroupContextType | null>(null);

const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
    ({ value, onValueChange, children, className }, ref) => {
        return (
            <RadioGroupContext.Provider value={{ value, onValueChange }}>
                <div ref={ref} className={cn('grid gap-2', className)} role="radiogroup">
                    {children}
                </div>
            </RadioGroupContext.Provider>
        );
    }
);
RadioGroup.displayName = 'RadioGroup';

interface RadioGroupItemProps {
    value: string;
    label: string;
    className?: string;
}

const RadioGroupItem = React.forwardRef<HTMLButtonElement, RadioGroupItemProps>(
    ({ value, label, className }, ref) => {
        const context = React.useContext(RadioGroupContext);
        if (!context) throw new Error('RadioGroupItem must be used within RadioGroup');

        const isSelected = context.value === value;

        return (
            <button
                ref={ref}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => context.onValueChange(value)}
                className={cn(
                    'flex items-center gap-2 px-3 py-2 rounded-input border text-sm transition-all duration-180',
                    isSelected
                        ? 'border-brand-lime bg-brand-lime-glow text-brand-lime'
                        : 'border-border-default bg-white/[0.04] text-text-secondary hover:border-border-strong hover:bg-white/[0.06]',
                    className
                )}
            >
                <span
                    className={cn(
                        'flex h-4 w-4 items-center justify-center rounded-full border-2 transition-all',
                        isSelected
                            ? 'border-brand-lime'
                            : 'border-border-strong'
                    )}
                >
                    {isSelected && (
                        <span className="h-2 w-2 rounded-full bg-brand-lime" />
                    )}
                </span>
                <span>{label}</span>
            </button>
        );
    }
);
RadioGroupItem.displayName = 'RadioGroupItem';

export { RadioGroup, RadioGroupItem };
