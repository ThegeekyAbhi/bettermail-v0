import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import {
  Inbox,
  Archive,
  Trash2,
  Star,
  Send,
  AlertTriangle,
  Settings,
  Mail,
  FileText,
  Menu,
} from 'lucide-react';
import { themeColors, buttonVariants } from '@/lib/theme-constants';
import { AccountSwitcher } from './email/AccountSwitcher';
import { ComposeEmailDialog } from './email/ComposeEmailDialog';
import { useSidebar } from '@/context/SidebarContext';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const sidebarLinks = [
  {
    label: 'Inbox',
    href: '/app/inbox',
    icon: <Inbox className="h-4 w-4" />,
  },
  {
    label: 'Starred',
    href: '/app/starred',
    icon: <Star className="h-4 w-4" />,
  },
  {
    label: 'Sent',
    href: '/app/sent',
    icon: <Send className="h-4 w-4" />,
  },
  {
    label: 'Drafts',
    href: '/app/drafts',
    icon: <FileText className="h-4 w-4" />,
  },
  {
    label: 'Archive',
    href: '/app/archive',
    icon: <Archive className="h-4 w-4" />,
  },
  {
    label: 'Spam',
    href: '/app/spam',
    icon: <AlertTriangle className="h-4 w-4" />,
  },
  {
    label: 'Trash',
    href: '/app/trash',
    icon: <Trash2 className="h-4 w-4" />,
  },
];

const labelLinks = [
  {
    label: 'Work',
    href: '/app/labels/work',
    color: 'bg-blue-500',
  },
  {
    label: 'Personal',
    href: '/app/labels/personal',
    color: 'bg-green-500',
  },
  {
    label: 'Finance',
    href: '/app/labels/finance',
    color: 'bg-yellow-500',
  },
];

export function DashboardSidebar() {
  const { isCollapsed, toggleSidebar } = useSidebar();
  const [isComposeOpen, setIsComposeOpen] = useState(false);

  return (
    <div
      className={`h-full flex flex-col py-4 transition-all duration-300 ease-in-out ${themeColors.background.primary}`}
    >
      {/* Header with Menu Toggle */}
      <div className="flex items-center justify-start px-4 mb-6">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg hover:bg-muted"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Account Switcher */}
      <div className={`px-4 mb-6 ${isCollapsed ? 'hidden' : 'block'}`}>
        <AccountSwitcher />
      </div>

      {/* Compose Button */}
      <div className="px-4 mb-6">
        {isCollapsed ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={() => setIsComposeOpen(true)}
                className={`flex items-center gap-2 rounded-lg ${buttonVariants.primary} text-sm font-medium w-full justify-center p-3`}
              >
                <Mail className="h-4 w-4" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p>Compose</p>
            </TooltipContent>
          </Tooltip>
        ) : (
          <button
            onClick={() => setIsComposeOpen(true)}
            className={`flex items-center gap-2 rounded-lg ${buttonVariants.primary} text-sm font-medium w-full justify-center px-4 py-3`}
          >
            <Mail className="h-4 w-4" />
            <span>Compose</span>
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <div className="flex-1 px-4 overflow-y-auto scrollbar-thin">
        <div className="space-y-1 mb-8">
          {sidebarLinks.map((link, index) =>
            isCollapsed ? (
              <Tooltip key={index}>
                <TooltipTrigger asChild>
                  <Link
                    to={link.href}
                    className={`flex items-center gap-3 px-3 py-2 text-sm ${themeColors.text.muted} ${themeColors.hover.primary} ${themeColors.hover.text} rounded-lg transition-all duration-200 justify-center`}
                  >
                    {link.icon}
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p>{link.label}</p>
                </TooltipContent>
              </Tooltip>
            ) : (
              <Link
                key={index}
                to={link.href}
                className={`flex items-center gap-3 px-3 py-2 text-sm ${themeColors.text.muted} ${themeColors.hover.primary} ${themeColors.hover.text} rounded-lg transition-all duration-200`}
              >
                {link.icon}
                <span>{link.label}</span>
              </Link>
            )
          )}
        </div>

        {/* Labels Section */}
        <div className={isCollapsed ? 'hidden' : ''}>
          <h3
            className={`px-3 mb-3 text-xs font-medium ${themeColors.text.subtle} uppercase tracking-wider`}
          >
            Labels
          </h3>
          <div className="space-y-1">
            {labelLinks.map((link, index) => (
              <Link
                key={index}
                to={link.href}
                className={`flex items-center gap-3 px-3 py-2 text-sm ${themeColors.text.muted} ${themeColors.hover.primary} ${themeColors.hover.text} rounded-lg transition-all duration-200`}
              >
                <span className={`h-2 w-2 rounded-full ${link.color}`}></span>
                {!isCollapsed && <span>{link.label}</span>}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Settings at bottom */}
      <div
        className={`px-4 border-t ${themeColors.border.primary} pt-4 mt-auto`}
      >
        {isCollapsed ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <Link
                to="/app/settings"
                className={`flex items-center gap-3 px-3 py-2 text-sm ${themeColors.text.muted} ${themeColors.hover.primary} ${themeColors.hover.text} rounded-lg transition-all duration-200 justify-center`}
              >
                <Settings className="h-4 w-4" />
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p>Settings</p>
            </TooltipContent>
          </Tooltip>
        ) : (
          <Link
            to="/app/settings"
            className={`flex items-center gap-3 px-3 py-2 text-sm ${themeColors.text.muted} ${themeColors.hover.primary} ${themeColors.hover.text} rounded-lg transition-all duration-200`}
          >
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </Link>
        )}
      </div>

      {/* Compose Email Dialog */}
      <ComposeEmailDialog
        isOpen={isComposeOpen}
        onClose={() => setIsComposeOpen(false)}
      />
    </div>
  );
}
