'use client';

import * as React from 'react';
import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

// Toast Types
interface Toast {
    id: string;
    message: string;
    variant: 'success' | 'error' | 'info';
}

interface ToastContextType {
    toasts: Toast[];
    addToast: (message: string, variant?: Toast['variant']) => void;
    removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

// Toast Provider
export function ToastProvider({ children }: { children: ReactNode }) {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const addToast = useCallback((message: string, variant: Toast['variant'] = 'success') => {
        const id = crypto.randomUUID();
        setToasts((prev) => [...prev, { id, message, variant }]);

        // Auto-remove after 4 seconds
        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id));
        }, 4000);
    }, []);

    const removeToast = useCallback((id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    return (
        <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
            {children}
            <ToastContainer toasts={toasts} onRemove={removeToast} />
        </ToastContext.Provider>
    );
}

// Hook to use toast
export function useToast() {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
}

// Toast Container
function ToastContainer({
    toasts,
    onRemove,
}: {
    toasts: Toast[];
    onRemove: (id: string) => void;
}) {
    return (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
            {toasts.map((toast) => (
                <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
            ))}
        </div>
    );
}

// Individual Toast
function ToastItem({
    toast,
    onRemove,
}: {
    toast: Toast;
    onRemove: (id: string) => void;
}) {
    const Icon = {
        success: CheckCircle,
        error: AlertCircle,
        info: Info,
    }[toast.variant];

    const colorClasses = {
        success: 'border-semantic-success/30 text-semantic-success',
        error: 'border-semantic-danger/30 text-semantic-danger',
        info: 'border-semantic-info/30 text-semantic-info',
    }[toast.variant];

    return (
        <div
            className={cn(
                'flex items-center gap-3 rounded-card border bg-bg-panel px-4 py-3 shadow-card animate-fade-in min-w-[280px]',
                colorClasses
            )}
        >
            <Icon className="h-5 w-5 shrink-0" />
            <p className="flex-1 text-sm text-text-primary">{toast.message}</p>
            <button
                onClick={() => onRemove(toast.id)}
                className="shrink-0 text-text-muted hover:text-text-primary transition-colors"
            >
                <X className="h-4 w-4" />
            </button>
        </div>
    );
}
