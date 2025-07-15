import { useState, useRef } from 'react';
import { Link } from '@tanstack/react-router';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { Menu, User, Settings, LogOut, Search, X } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import useAuth from '@/hooks/useAuth';
import { useIsMobile } from '@/hooks/use-mobile';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { SearchBar } from '@/components/ui/SearchBar';
import { themeColors } from '@/lib/theme-constants';

interface DashboardNavbarProps {
  onSelectEmail?: (emailId: string) => void;
  onToggleSidebar?: () => void; // Add callback for sidebar toggle
}

export function DashboardNavbar({
  onSelectEmail,
  onToggleSidebar,
}: DashboardNavbarProps) {
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const { user } = useAuthStore();
  const { logout } = useAuth();
  const isMobile = useIsMobile();
  const userDropdownRef = useRef<HTMLDivElement>(null);

  // Close user dropdown when clicking outside
  useOnClickOutside(userDropdownRef as React.RefObject<HTMLElement>, () => {
    setShowUserDropdown(false);
  });

  const handleSearchEmailSelect = (emailId: string) => {
    if (onSelectEmail) {
      onSelectEmail(emailId);
    }
  };

  return (
    <div
      className={`w-full h-full flex items-center justify-between px-4 ${themeColors.background.primary} border-b ${themeColors.border.primary}`}
    >
      <div className="flex items-center gap-3">
        {isMobile && (
          <button
            onClick={onToggleSidebar} // Use the callback instead of local state
            className={`p-2 rounded-lg ${themeColors.hover.primary} ${themeColors.text.muted} ${themeColors.hover.text} transition-all duration-200 touch-target-sm`}
          >
            <Menu className="h-5 w-5" />
          </button>
        )}
        <div className="flex items-center gap-2">
          <span
            className={`text-lg font-semibold ${themeColors.text.primary} tracking-tight`}
          >
            BetterMail
          </span>
        </div>
      </div>

      {/* Desktop Search Bar */}
      <div className="flex-1 mx-8 max-w-lg hidden md:block">
        <SearchBar onSelectEmail={handleSearchEmailSelect} />
      </div>

      {/* Right side actions */}
      <div className="flex items-center gap-2">
        {/* Mobile Search Button */}
        {isMobile && (
          <button
            onClick={() => setIsSearchActive(!isSearchActive)}
            className={`p-2 rounded-lg ${themeColors.hover.primary} ${themeColors.text.muted} ${themeColors.hover.text} transition-all duration-200 touch-target-sm`}
            aria-label={isSearchActive ? 'Close search' : 'Open search'}
          >
            {isSearchActive ? (
              <X className="h-5 w-5" />
            ) : (
              <Search className="h-5 w-5" />
            )}
          </button>
        )}

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* User Menu */}
        <div className="relative" ref={userDropdownRef}>
          <button
            onClick={() => setShowUserDropdown(!showUserDropdown)}
            className={`h-8 w-8 rounded-full bg-gradient-to-br ${themeColors.background.elevated} ${themeColors.text.secondary} hover:bg-gradient-to-br ${themeColors.hover.primary} flex items-center justify-center transition-all duration-200 border ${themeColors.border.secondary} touch-target-sm`}
            aria-label="User menu"
          >
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={user.name || 'User'}
                className="h-8 w-8 rounded-full object-cover"
              />
            ) : (
              <User className="h-4 w-4" />
            )}
          </button>

          {/* User Dropdown */}
          {showUserDropdown && (
            <div
              className={`absolute right-0 top-full mt-2 w-48 ${themeColors.background.secondary} backdrop-blur-md rounded-lg shadow-lg border ${themeColors.border.primary} py-1 z-50`}
            >
              <div
                className={`px-3 py-2 border-b ${themeColors.border.secondary}`}
              >
                <p
                  className={`text-sm font-medium ${themeColors.text.primary}`}
                >
                  {user?.name}
                </p>
                <p className={`text-xs ${themeColors.text.muted}`}>
                  {user?.email}
                </p>
              </div>
              <Link
                to="/app/settings"
                className={`flex items-center gap-2 px-3 py-2 text-sm ${themeColors.text.secondary} ${themeColors.hover.primary} ${themeColors.hover.text} transition-all duration-200 touch-target-sm`}
                onClick={() => setShowUserDropdown(false)}
              >
                <Settings className="h-4 w-4" />
                Settings
              </Link>
              <button
                onClick={() => {
                  logout();
                  setShowUserDropdown(false);
                  window.location.href = '/';
                }}
                className={`w-full flex items-center gap-2 px-3 py-2 text-sm ${themeColors.text.secondary} ${themeColors.hover.primary} ${themeColors.hover.text} transition-all duration-200 touch-target-sm`}
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Search Overlay */}
      {isSearchActive && isMobile && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsSearchActive(false)}
        >
          <div
            className={`p-4 pt-16 ${themeColors.background.primary}`}
            onClick={(e) => e.stopPropagation()}
          >
            <SearchBar
              onSelectEmail={(emailId: string) => {
                handleSearchEmailSelect(emailId);
                setIsSearchActive(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
