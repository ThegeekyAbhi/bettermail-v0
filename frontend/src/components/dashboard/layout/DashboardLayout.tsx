import React from 'react';
import { DashboardNavbar } from '../DashboardNavbar';
import { DashboardSidebar } from '../DashboardSidebar';

interface DashboardLayoutProps {
    children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
    return (
        <div className="h-screen flex flex-col bg-slate-950">
            <div className="h-14 border-b border-slate-800">
                <DashboardNavbar />
            </div>

            <div className="flex-grow flex overflow-hidden">
                <div className="hidden md:block w-64 border-r border-slate-800 bg-slate-950">
                    <DashboardSidebar />
                </div>

                <main className="flex-grow overflow-auto bg-slate-950">
                    {children}
                </main>
            </div>
        </div>
    );
}
