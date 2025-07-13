import { useState, useEffect } from 'react';
import { Link } from '@tanstack/react-router';
import { Sidebar, SidebarBody, SidebarLink } from '@/components/ui/sidebar';
import { SlackIntegrationDialog } from '../slack/slackIntegration';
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
  Slack,
  Plus,
  Users,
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

const labelLinks: any[] = [];

interface SlackAccount {
  slack_team_id: string;
  slack_team_name: string;
  slack_bot_user_id: string;
  slack_user_id: string;
  created_at: string;
}

interface DashboardSidebarProps {
  isOpen?: boolean;
  setIsOpen?: (open: boolean) => void;
}

export function DashboardSidebar({
  isOpen: externalIsOpen,
  setIsOpen: externalSetIsOpen,
}: DashboardSidebarProps) {
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [internalIsOpen, setInternalIsOpen] = useState(true);
  const [isSlackIntegrationOpen, setIsSlackIntegrationOpen] = useState(false);
  const [slackAccounts, setSlackAccounts] = useState<SlackAccount[]>([]);
  const [, setIsLoadingSlack] = useState(false);

  // Use external state if provided, otherwise use internal state
  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;
  const setIsOpen: React.Dispatch<React.SetStateAction<boolean>> =
    externalSetIsOpen !== undefined
      ? (value) =>
          externalSetIsOpen(typeof value === 'function' ? value(isOpen) : value)
      : setInternalIsOpen;

  // Fetch Slack accounts
  const fetchSlackAccounts = async () => {
    setIsLoadingSlack(true);
    try {
      const response = await fetch('http://localhost:3000/api/slack/accounts', {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token') ?? ''}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setSlackAccounts(data.accounts || []);
      }
    } catch (error) {
      console.error('Error fetching Slack accounts:', error);
    } finally {
      setIsLoadingSlack(false);
    }
  };

  useEffect(() => {
    fetchSlackAccounts();
  }, []);

  // Handle Slack integration success (call this after successful integration)
  const handleSlackIntegrationSuccess = () => {
    fetchSlackAccounts();
    setIsSlackIntegrationOpen(false);
  };

  return (
    <Sidebar open={isOpen} setOpen={setIsOpen} autoCollapse={false}>
      <SidebarBody
        className={cn(
          'flex flex-col mt-20 max-w-[50vw] h-full min-w-[100px] min-h-[95vh] px-1',
          isOpen
            ? 'justify-start items-start'
            : 'hidden md:flex justify-center bg-red-500 mx-auto items-center',
          themeColors.background.primary
        )}
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        {
          <div className="px-5 mb-6 w-full overflow-x-hidden scrollbar-none">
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
                  className={`flex items-center justify-center rounded-lg ${buttonVariants.primary} text-sm font-medium w-full p-3`}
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
          <div className="space-y-1 mb-6">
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

          {/* Integrations Section */}
          <div className="mb-6">
            <h3
              className={`px-3 mb-3 text-xs font-medium ${themeColors.text.subtle} uppercase tracking-wider`}
            >
              Integrations
            </h3>
            <div className="space-y-2">
              {/* Slack Integration */}
              <div className="relative">
                {isOpen ? (
                  <div className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-neutral-700 transition-all duration-200">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Slack className="h-4 w-4 text-[#4A154B] dark:text-[#E01E5A]" />
                        {slackAccounts.length > 0 && (
                          <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full border border-white dark:border-neutral-800" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-neutral-700 dark:text-neutral-200">
                          Slack
                        </p>
                        {slackAccounts.length > 0 && (
                          <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                            {slackAccounts.length > 1
                              ? `${slackAccounts.length} workspaces`
                              : slackAccounts[0].slack_team_name}
                          </p>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => setIsSlackIntegrationOpen(true)}
                      className="flex items-center justify-center w-6 h-6 rounded-md bg-gray-100 dark:bg-neutral-800 hover:bg-gray-200 dark:hover:bg-neutral-700 transition-all duration-200 group"
                    >
                      {slackAccounts.length > 0 ? (
                        <Users className="w-3 h-3 text-neutral-600 dark:text-neutral-400" />
                      ) : (
                        <Plus className="w-3 h-3 text-neutral-600 dark:text-neutral-400 group-hover:text-neutral-700 dark:group-hover:text-neutral-300" />
                      )}
                    </button>
                  </div>
                ) : (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        onClick={() => setIsSlackIntegrationOpen(true)}
                        className="flex items-center justify-center w-full p-3 rounded-lg hover:bg-gray-200 dark:hover:bg-neutral-700 transition-all duration-200 group relative"
                      >
                        <Slack className="h-4 w-4 text-[#4A154B] dark:text-[#E01E5A]" />
                        {slackAccounts.length > 0 && (
                          <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full border border-white dark:border-neutral-800" />
                        )}
                      </button>
                    </TooltipTrigger>
                    <TooltipContent side="right">
                      <p>
                        {slackAccounts.length > 0
                          ? `Slack (${slackAccounts.length} connected)`
                          : 'Connect Slack'}
                      </p>
                    </TooltipContent>
                  </Tooltip>
                )}
              </div>
            </div>
          </div>

          {/* Labels Section */}
          {labelLinks.length > 0 && (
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
          )}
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

      <SlackIntegrationDialog
        isOpen={isSlackIntegrationOpen}
        onClose={() => setIsSlackIntegrationOpen(false)}
        onSuccess={handleSlackIntegrationSuccess}
        existingAccounts={slackAccounts}
      />

      <ComposeEmailDialog
        isOpen={isComposeOpen}
        onClose={() => setIsComposeOpen(false)}
      />
    </Sidebar>
  );
}
