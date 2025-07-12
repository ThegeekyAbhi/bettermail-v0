import { useState } from 'react';
import { DashboardNavbar } from '@/components/dashboard/DashboardNavbar';
import { DashboardSidebar } from '@/components/dashboard/DashboardSidebar';
import { useIsMobile } from '@/hooks/use-mobile';
import type { Email } from '@/types/email.types';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false); // Shared sidebar state
  const isMobile = useIsMobile();

  const handleSelectEmail = (email: Email) => {
    setSelectedEmail(email);
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="relative max-w-screen flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* Sidebar */}
      <DashboardSidebar 
        isOpen={isMobile ? sidebarOpen : undefined} // Only control on mobile
        setIsOpen={isMobile ? setSidebarOpen : undefined} // Only control on mobile
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <div className="h-16 flex-shrink-0">
          <DashboardNavbar 
            onSelectEmail={handleSelectEmail} 
            onToggleSidebar={toggleSidebar} // Pass toggle function
          />
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobile && sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}