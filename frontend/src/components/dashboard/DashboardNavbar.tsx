import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { Bell, Mail, Menu, Search, User } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import useAuth from '@/hooks/useAuth';
import { useIsMobile } from '@/hooks/use-mobile';

export function DashboardNavbar() {
    const [isSearchActive, setIsSearchActive] = useState(false);
    const { user } = useAuthStore();
    const { logout } = useAuth();
    const isMobile = useIsMobile();

    const [showMobileMenu, setShowMobileMenu] = useState(false);

    const toggleMobileMenu = () => {
        setShowMobileMenu(!showMobileMenu);
    };

    return (
        <div className="w-full h-full flex items-center justify-between px-4">
            <div className="flex items-center gap-3">
                {isMobile && (
                    <button
                        onClick={toggleMobileMenu}
                        className="p-1 rounded-md hover:bg-slate-800 text-slate-300"
                    >
                        <Menu className="h-5 w-5" />
                    </button>
                )}
                <div className="flex items-center gap-2">
                    <span className="h-8 w-8 bg-blue-600 rounded-md flex items-center justify-center">
                        <Mail className="h-5 w-5 text-white" />
                    </span>
                    <span className="text-lg font-medium text-white">BetterMail</span>
                </div>
            </div>

            <div className="flex-1 mx-8 max-w-lg hidden md:block">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search emails..."
                        className="w-full bg-slate-800 border border-slate-700 rounded-md pl-10 pr-4 py-1.5 text-sm text-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                </div>
            </div>

            <div className="flex items-center gap-2">
                <button className="p-2 rounded-md hover:bg-slate-800 text-slate-300">
                    <Search className="h-5 w-5 md:hidden" />
                </button>
                <button className="p-2 rounded-md hover:bg-slate-800 text-slate-300 relative">
                    <Bell className="h-5 w-5" />
                    <span className="absolute top-1 right-1 h-2 w-2 bg-blue-500 rounded-full"></span>
                </button>
                <ThemeToggle />
                <div className="relative">
                    <button
                        className="h-8 w-8 rounded-full bg-slate-700 text-slate-300 flex items-center justify-center hover:bg-slate-600"
                        onClick={() => { }}
                    >
                        <User className="h-5 w-5" />
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {showMobileMenu && (
                <div className="fixed inset-0 z-50 bg-black bg-opacity-50" onClick={() => setShowMobileMenu(false)}>
                    <div
                        className="h-full w-64 bg-slate-900 p-4 transform transition-transform duration-200"
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-2">
                                <span className="h-8 w-8 bg-blue-600 rounded-md flex items-center justify-center">
                                    <Mail className="h-5 w-5 text-white" />
                                </span>
                                <span className="text-lg font-medium text-white">BetterMail</span>
                            </div>
                        </div>

                        {/* Mobile sidebar content here */}
                        <div className="border-t border-slate-800 pt-4 mt-4">
                            <button
                                onClick={logout}
                                className="w-full text-left px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white rounded-md"
                            >
                                Sign out
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
