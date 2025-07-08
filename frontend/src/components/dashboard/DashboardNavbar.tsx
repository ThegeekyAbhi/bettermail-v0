import { useState, useRef } from 'react';
import { Link } from '@tanstack/react-router';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { Bell, Mail, Menu, User, Settings, LogOut } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import useAuth from '@/hooks/useAuth';
import { useIsMobile } from '@/hooks/use-mobile';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { SearchBar } from '@/components/ui/SearchBar';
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
    <div className="w-full h-full flex items-center justify-between px-4 bg-gradient-to-r dark:from-zinc-950 dark:to-zinc-900 from-white to-slate-50 border-b dark:border-zinc-800/50 border-slate-200/60">
      <div className="flex items-center gap-3">
        {isMobile && (
          <button
            onClick={toggleMobileMenu}
            className="p-2 rounded-lg dark:hover:bg-zinc-800/60 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-all duration-200"
          >
            <Menu className="h-5 w-5" />
          </button>
        )}
        <div className="flex items-center gap-2">
          <span className="h-8 w-8 bg-gradient-to-br from-blue-600 to-blue-500 rounded-lg flex items-center justify-center shadow-lg">
            <Mail className="h-5 w-5 text-white" />
          </span>
          <span className="text-lg font-semibold dark:text-zinc-100 text-slate-900 tracking-tight">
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
            className="p-2 rounded-lg dark:hover:bg-zinc-800/60 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-all duration-200"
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
        <button className="p-2 rounded-lg dark:hover:bg-zinc-800/60 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-all duration-200 relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-blue-500 rounded-full animate-pulse"></span>
        </button>
        <ThemeToggle />
        <div className="relative" ref={userDropdownRef}>
          <button
            onClick={() => setShowUserDropdown(!showUserDropdown)}
            className="h-8 w-8 rounded-full bg-gradient-to-br dark:from-zinc-700 dark:to-zinc-600 dark:text-zinc-200 dark:hover:from-zinc-600 dark:hover:to-zinc-500 from-slate-200 to-slate-300 text-slate-700 hover:from-slate-300 hover:to-slate-400 flex items-center justify-center transition-all duration-200 dark:border-zinc-600/50 border-slate-400/50"
          >
            <User className="h-4 w-4" />
          </button>

          {/* User Dropdown */}
          {showUserDropdown && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-zinc-900 rounded-lg shadow-lg border dark:border-zinc-800/50 border-slate-200/60 py-1 z-50">
              <div className="px-3 py-2 border-b dark:border-zinc-800/50 border-slate-200/60">
                <p className="text-sm font-medium dark:text-zinc-200 text-slate-900">
                  {user?.name}
                </p>
                <p className="text-xs dark:text-zinc-400 text-slate-500">
                  {user?.email}
                </p>
              </div>
              <Link
                to="/app/settings"
                className="flex items-center gap-2 px-3 py-2 text-sm dark:text-zinc-300 dark:hover:bg-zinc-800/60 dark:hover:text-zinc-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200"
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
                className="w-full flex items-center gap-2 px-3 py-2 text-sm dark:text-zinc-300 dark:hover:bg-zinc-800/60 dark:hover:text-zinc-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200"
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
            className="h-full w-64 bg-gradient-to-b dark:from-zinc-950 dark:to-zinc-900 from-white to-slate-50 p-4 transform transition-transform duration-200 border-r dark:border-zinc-800/50 border-slate-200/60"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="h-8 w-8 bg-gradient-to-br from-blue-600 to-blue-500 rounded-lg flex items-center justify-center shadow-lg">
                  <Mail className="h-5 w-5 text-white" />
                </span>
                <span className="text-lg font-semibold dark:text-zinc-100 text-slate-900 tracking-tight">
                  BetterMail
                </span>
              </div>
            </div>

            {/* Mobile sidebar content here */}
            <div className="border-t dark:border-zinc-800/50 border-slate-200/60 pt-4 mt-4">
              <button
                onClick={logout}
                className="w-full text-left px-3 py-2.5 text-sm dark:text-zinc-400 dark:hover:bg-zinc-800/60 dark:hover:text-zinc-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 rounded-lg transition-all duration-200"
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
            className="p-4 pt-16 bg-gradient-to-b dark:from-zinc-950 dark:to-zinc-900 from-white to-slate-50"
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
