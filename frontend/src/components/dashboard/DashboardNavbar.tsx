import { useState, useRef } from 'react';
import { Link } from '@tanstack/react-router';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { Bell, Mail, Menu, User, Settings, LogOut } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import useAuth from '@/hooks/useAuth';
import { useIsMobile } from '@/hooks/use-mobile';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { SearchBar } from '@/components/ui/SearchBar';
import { themeColors, buttonVariants } from '@/lib/theme-constants';
import type { Email } from '@/types/email.types';

interface DashboardNavbarProps {
  onSelectEmail?: (email: Email) => void;
}

export function DashboardNavbar({ onSelectEmail }: DashboardNavbarProps) {
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const { user } = useAuthStore();
  const { logout } = useAuth();
  const isMobile = useIsMobile();
  const userDropdownRef = useRef<HTMLDivElement>(null);

  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Close user dropdown when clicking outside
  useOnClickOutside([userDropdownRef], () => {
    setShowUserDropdown(false);
  });
  useOnClickOutside(userDropdownRef, () => setShowUserDropdown(false));

  const toggleMobileMenu = () => {
    setShowMobileMenu(!showMobileMenu);
  };

  const handleSearchEmailSelect = (email: Email) => {
    if (onSelectEmail) {
      onSelectEmail(email);
    }
  };

  return (
    <div
      className={`w-full h-full flex items-center justify-between px-4 ${themeColors.background.primary} border-b ${themeColors.border.primary}`}
    >
      <div className="flex items-center gap-3">
        {isMobile && (
          <button
            onClick={toggleMobileMenu}
            className={`p-2 rounded-lg ${themeColors.hover.primary} ${themeColors.text.muted} ${themeColors.hover.text} transition-all duration-200 touch-target-sm`}
          >
            <Menu className="h-5 w-5" />
          </button>
        )}
        <div className="flex items-center gap-2">
          <span className="h-8 w-8 bg-gradient-to-br from-blue-600 to-blue-500 rounded-lg flex items-center justify-center shadow-lg">
            <Mail className="h-5 w-5 text-white" />
          </span>
          <span
            className={`text-lg font-semibold ${themeColors.text.primary} tracking-tight`}
          >
            BetterMail
          </span>
        </div>
      </div>

      <div className="flex-1 mx-8 max-w-lg hidden md:block">
        <SearchBar onSelectEmail={handleSearchEmailSelect} />
      </div>

      <div className="flex items-center gap-2">
        {isMobile && (
          <button
            onClick={() => setIsSearchActive(!isSearchActive)}
            className={`p-2 rounded-lg ${themeColors.hover.primary} ${themeColors.text.muted} ${themeColors.hover.text} transition-all duration-200 touch-target-sm`}
            aria-label={isSearchActive ? 'Close search' : 'Open search'}
          >
            {isSearchActive ? (
              <span className="h-5 w-5 flex items-center justify-center font-bold text-sm">
                ×
              </span>
            ) : (
              <span className="h-5 w-5 flex items-center justify-center">
                🔍
              </span>
            )}
          </button>
        )}
        <button
          className={`p-2 rounded-lg ${themeColors.hover.primary} ${themeColors.text.muted} ${themeColors.hover.text} transition-all duration-200 relative touch-target-sm`}
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-blue-500 rounded-full animate-pulse"></span>
        </button>
        <ThemeToggle />
        <div className="relative" ref={userDropdownRef}>
          <button
            onClick={() => setShowUserDropdown(!showUserDropdown)}
            className={`h-8 w-8 rounded-full bg-gradient-to-br ${themeColors.background.elevated} ${themeColors.text.secondary} hover:bg-gradient-to-br ${themeColors.hover.primary} flex items-center justify-center transition-all duration-200 border ${themeColors.border.secondary} touch-target-sm`}
            aria-label="User menu"
          >
            <User className="h-4 w-4" />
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

      {/* Mobile menu */}
      {showMobileMenu && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          onClick={() => setShowMobileMenu(false)}
        >
          <div
            className={`h-full w-64 ${themeColors.background.primary} p-4 transform transition-transform duration-200 border-r ${themeColors.border.primary}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="h-8 w-8 bg-gradient-to-br from-blue-600 to-blue-500 rounded-lg flex items-center justify-center shadow-lg">
                  <Mail className="h-5 w-5 text-white" />
                </span>
                <span
                  className={`text-lg font-semibold ${themeColors.text.primary} tracking-tight`}
                >
                  BetterMail
                </span>
              </div>
            </div>

            {/* Mobile sidebar content here */}
            <div
              className={`border-t ${themeColors.border.secondary} pt-4 mt-4`}
            >
              <button
                onClick={logout}
                className={`w-full text-left px-3 py-2.5 text-sm ${themeColors.text.muted} ${themeColors.hover.primary} ${themeColors.hover.text} rounded-lg transition-all duration-200 touch-target`}
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      )}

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
              onSelectEmail={(email) => {
                handleSearchEmailSelect(email);
                setIsSearchActive(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
