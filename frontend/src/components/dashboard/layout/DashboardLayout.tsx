import React from 'react';
import { DashboardNavbar } from '../DashboardNavbar';
import { DashboardSidebar } from '../DashboardSidebar';
import { FloatingAIChat } from '@/components/ui/FloatingAIChat';
import { themeColors } from '@/lib/theme-constants';
import type { Email } from '@/types/email.types';
import { useSidebar } from '@/context/SidebarContext';

interface DashboardLayoutProps {
  children: React.ReactNode;
  onSelectEmail?: (email: Email) => void;
}

export function DashboardLayout({
  children,
  onSelectEmail,
}: DashboardLayoutProps) {
  const { isCollapsed } = useSidebar();

  return (
    <div className={`h-screen flex flex-col ${themeColors.background.primary}`}>
      <div
        className={`h-14 border-b ${themeColors.border.primary} flex-shrink-0`}
      >
        <DashboardNavbar onSelectEmail={onSelectEmail} />
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div
          className={`hidden md:block border-r ${themeColors.border.primary} ${
            themeColors.background.primary
          } flex-shrink-0 transition-all duration-300 ease-in-out ${
            isCollapsed ? 'w-20' : 'w-64'
          }`}
        >
          <DashboardSidebar />
        </div>

        <main
          className={`flex-1 ${themeColors.background.primary} overflow-hidden`}
        >
          {children}
        </main>
      </div>

      {/* Floating AI Chat */}
      <FloatingAIChat />
    </div>
  );
}
