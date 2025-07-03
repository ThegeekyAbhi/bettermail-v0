import React from 'react';
import { DashboardNavbar } from '../DashboardNavbar';
import { DashboardSidebar } from '../DashboardSidebar';

interface DashboardLayoutProps {
    children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
    return (
        <div className="h-screen flex flex-col bg-gradient-to-br dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 from-slate-50 via-white to-slate-100">
            <div className="h-14 border-b dark:border-zinc-800/50 border-slate-200/60">
                <DashboardNavbar />
            </div>

            <div className="flex-grow flex overflow-hidden">
                <div className="hidden md:block w-64 border-r dark:border-zinc-800/50 border-slate-200/60 bg-gradient-to-b dark:from-zinc-950 dark:to-zinc-900 from-white to-slate-50">
                    <DashboardSidebar />
                </div>

                <main className="flex-grow overflow-auto bg-gradient-to-br dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 from-slate-50 via-white to-slate-100">
                    {children}
                </main>
            </div>
        </div>
    );
}
