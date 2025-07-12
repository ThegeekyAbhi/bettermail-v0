import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Sidebar, SidebarBody, SidebarLink } from '@/components/ui/sidebar';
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
} from 'lucide-react';
import { themeColors, buttonVariants } from '@/lib/theme-constants';
import { AccountSwitcher } from './email/AccountSwitcher';
import { ComposeEmailDialog } from './email/ComposeEmailDialog';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

const sidebarLinks = [
  {
    label: 'Inbox',
    href: '/app/inbox',
    icon: (
      <Inbox className="h-4 w-4 shrink-0 text-neutral-700 dark:text-neutral-200" />
    ),
  },
  {
    label: 'Starred',
    href: '/app/starred',
    icon: (
      <Star className="h-4 w-4 shrink-0 text-neutral-700 dark:text-neutral-200" />
    ),
  },
  {
    label: 'Sent',
    href: '/app/sent',
    icon: (
      <Send className="h-4 w-4 shrink-0 text-neutral-700 dark:text-neutral-200" />
    ),
  },
  {
    label: 'Drafts',
    href: '/app/drafts',
    icon: (
      <FileText className="h-4 w-4 shrink-0 text-neutral-700 dark:text-neutral-200" />
    ),
  },
  {
    label: 'Archive',
    href: '/app/archive',
    icon: (
      <Archive className="h-4 w-4 shrink-0 text-neutral-700 dark:text-neutral-200" />
    ),
  },
  {
    label: 'Spam',
    href: '/app/spam',
    icon: (
      <AlertTriangle className="h-4 w-4 shrink-0 text-neutral-700 dark:text-neutral-200" />
    ),
  },
  {
    label: 'Trash',
    href: '/app/trash',
    icon: (
      <Trash2 className="h-4 w-4 shrink-0 text-neutral-700 dark:text-neutral-200" />
    ),
  },
];

const labelLinks = [
  {
    label: 'Work',
    href: '/app/labels/work',
    icon: <span className="h-2 w-2 rounded-full bg-blue-500"></span>,
  },
  {
    label: 'Personal',
    href: '/app/labels/personal',
    icon: <span className="h-2 w-2 rounded-full bg-green-500"></span>,
  },
  {
    label: 'Finance',
    href: '/app/labels/finance',
    icon: <span className="h-2 w-2 rounded-full bg-yellow-500"></span>,
  },
];

interface DashboardSidebarProps {
  // Allow external control of sidebar state
  isOpen?: boolean;
  setIsOpen?: (open: boolean) => void;
}

export function DashboardSidebar({
  isOpen: externalIsOpen,
  setIsOpen: externalSetIsOpen,
}: DashboardSidebarProps) {
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [internalIsOpen, setInternalIsOpen] = useState(true);

  // Use external state if provided, otherwise use internal state
  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;
  const setIsOpen =
    externalSetIsOpen !== undefined ? externalSetIsOpen : setInternalIsOpen;

  return (
    <Sidebar open={isOpen} setOpen={setIsOpen} autoCollapse={false}>
      <SidebarBody
        className={cn(
          'flex flex-col h-full min-w-[100px] min-h-[95vh] py-4 px-1',
          isOpen
            ? 'justify-start items-start '
            : 'hidden md:flex justify-center bg-red-500 mx-auto items-center ',
          themeColors.background.primary
        )}
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        {
          <div className="px-4 mb-6 w-full">
            <AccountSwitcher />
          </div>
        }

        <div className="px-1 mb-6 w-full max-w-[200px]">
          {isOpen ? (
            <button
              onClick={() => setIsComposeOpen(true)}
              className={`flex items-center gap-2 rounded-lg ${buttonVariants.primary} text-sm font-medium w-full justify-center px-4 py-3`}
            >
              <Mail className="h-4 w-4" />
              <span>Compose</span>
            </button>
          ) : (
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={() => setIsComposeOpen(true)}
                  className={`flex items-center justify-center  rounded-lg ${buttonVariants.primary} text-sm font-medium w-full p-3`}
                >
                  <Mail className="h-4 w-4" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p>Compose</p>
              </TooltipContent>
            </Tooltip>
          )}
        </div>

        <div className="flex-1 px-4 w-full overflow-y-auto scrollbar-thin">
          <div className="space-y-1 mb-8">
            {sidebarLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="block w-full"
                activeProps={{ className: 'bg-blue-100 dark:bg-blue-900' }}
              >
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div>
                      <SidebarLink
                        link={link}
                        className="w-full px-3 py-2 text-sm rounded-lg transition-all duration-200 hover:bg-gray-200 dark:hover:bg-neutral-700"
                      />
                    </div>
                  </TooltipTrigger>
                  {!isOpen && (
                    <TooltipContent side="right">
                      <p>{link.label}</p>
                    </TooltipContent>
                  )}
                </Tooltip>
              </Link>
            ))}
          </div>

          {
            <div>
              <h3
                className={`px-3 mb-3 text-xs font-medium ${themeColors.text.subtle} uppercase tracking-wider`}
              >
                Labels
              </h3>
              <div className="space-y-1">
                {labelLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="block w-full"
                    activeProps={{ className: 'bg-blue-100 dark:bg-blue-900' }}
                  >
                    <SidebarLink
                      link={link}
                      className="w-full px-3 py-2 text-sm rounded-lg transition-all duration-200 hover:bg-gray-200 dark:hover:bg-neutral-700"
                    />
                  </Link>
                ))}
              </div>
            </div>
          }
        </div>

        <div
          className={`px-4 border-t ${themeColors.border.primary} pt-4 mt-auto w-full`}
        >
          <Link
            to="/app/settings"
            className="block w-full"
            activeProps={{ className: 'bg-blue-100 dark:bg-blue-900' }}
          >
            <Tooltip>
              <TooltipTrigger asChild>
                <div>
                  <SidebarLink
                    link={{
                      label: 'Settings',
                      href: '/app/settings',
                      icon: (
                        <Settings className="h-4 w-4 shrink-0 text-neutral-700 dark:text-neutral-200" />
                      ),
                    }}
                    className="w-full px-3 py-2 text-sm rounded-lg transition-all duration-200 hover:bg-gray-200 dark:hover:bg-neutral-700"
                  />
                </div>
              </TooltipTrigger>
              {!isOpen && (
                <TooltipContent side="right">
                  <p>Settings</p>
                </TooltipContent>
              )}
            </Tooltip>
          </Link>
        </div>
      </SidebarBody>

      <ComposeEmailDialog
        isOpen={isComposeOpen}
        onClose={() => setIsComposeOpen(false)}
      />
    </Sidebar>
  );
}
