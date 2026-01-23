import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge Tailwind classes with clsx
 */
export function cn(...inputs: ClassValue[]): string {
    return twMerge(clsx(inputs));
}

/**
 * Format seconds to mm:ss
 */
export function formatDuration(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Parse mm:ss to seconds
 */
export function parseDuration(mmss: string): number {
    const [mins, secs] = mmss.split(':').map(Number);
    return (mins || 0) * 60 + (secs || 0);
}

/**
 * Format currency (USD)
 */
export function formatCurrency(cents: number): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(cents / 100);
}

/**
 * Format percentage
 */
export function formatPercent(value: number): string {
    return `${(value * 100).toFixed(1)}%`;
}

/**
 * Format delta as percentage with sign
 */
export function formatDelta(value: number): string {
    const sign = value >= 0 ? '+' : '';
    return `${sign}${(value * 100).toFixed(1)}%`;
}

/**
 * Format datetime for display
 */
export function formatDateTime(isoString: string): string {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
    }).format(date);
}

/**
 * Format date for display
 */
export function formatDate(isoString: string): string {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    }).format(date);
}

/**
 * Generate a simple UUID
 */
export function generateId(): string {
    return crypto.randomUUID();
}

/**
 * Get start of day
 */
export function startOfDay(date: Date): Date {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
}

/**
 * Get days ago
 */
export function daysAgo(days: number): Date {
    const d = new Date();
    d.setDate(d.getDate() - days);
    return startOfDay(d);
}
