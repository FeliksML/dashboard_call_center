import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

interface AppLayoutProps {
    children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
    return (
        <div className="min-h-screen bg-bg-app">
            <Sidebar />
            <Topbar />
            <main className="ml-sidebar pt-topbar">
                <div className="p-6">{children}</div>
            </main>
        </div>
    );
}
