import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { DataProvider } from '@/lib/mock';
import { ToastProvider } from '@/components/ui/toast';
import { AppLayout } from '@/components/layout/AppLayout';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'Call Center Tracker',
    description: 'Fast call logging + clear performance dashboard + leaderboard + simple pipeline.',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <DataProvider>
                    <ToastProvider>
                        <AppLayout>{children}</AppLayout>
                    </ToastProvider>
                </DataProvider>
            </body>
        </html>
    );
}
