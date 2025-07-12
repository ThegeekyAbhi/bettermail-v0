import { useEffect, useRef, useCallback } from 'react';
import { EmailPreview } from './EmailPreview';
import {
  RefreshCw,
  ChevronDown,
  Check,
  MoreHorizontal,
  Inbox,
  Search,
  Filter,
} from 'lucide-react';
import { useInfiniteEmails, useSyncEmails } from '@/hooks/use-emails';
import {
  ErrorFallback,
  EmptyMailbox,
  LoadingIndicator,
  LoadingMoreEmails,
} from './ErrorStates';
import type { Email } from '@/types/email.types';
import { useActiveAccount } from '@/context/ActiveAccountContext';
import { useAuthStore } from '@/store/authStore';

interface EmailListProps {
  onSelectEmail: (id: string) => void;
  folder?: string;
  label?: string;
}

export function EmailList({
  onSelectEmail,
  folder = 'inbox',
  label,
}: EmailListProps) {
  const syncEmailsMutation = useSyncEmails();
  const { activeAccount } = useActiveAccount();
  const { user } = useAuthStore();
  const loadMoreRef = useRef<HTMLDivElement>(null);

  // Fetch emails with infinite query
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteEmails({
    folder,
    label,
    accountId: activeAccount?.id?.toString(),
    limit: 20,
  });

  // Flatten all pages into a single array
  const emails = data?.pages.flatMap((page) => page.emails) || [];

  // Intersection Observer for infinite scroll
  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [target] = entries;
      if (target.isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
    [fetchNextPage, hasNextPage, isFetchingNextPage]
  );

  useEffect(() => {
    const element = loadMoreRef.current;
    if (!element) return;

    const option = {
      threshold: 0.1,
      rootMargin: '200px',
    };
    const observer = new IntersectionObserver(handleObserver, option);
    observer.observe(element);

    return () => observer.unobserve(element);
  }, [handleObserver]);

  // Handle refresh
  const handleRefresh = useCallback(async () => {
    if (!activeAccount) {
      console.error('No active account to refresh.');
      return;
    }
    try {
      await syncEmailsMutation.mutateAsync(activeAccount.id.toString());
      refetch();
    } catch (err) {
      console.error('Failed to sync emails:', err);
    }
  }, [activeAccount, syncEmailsMutation, refetch]);

  // Get unread count from all emails
  const unreadCount = emails.filter(
    (e: Email) => e.flags?.includes('\\Seen') !== true
  ).length;

  // Show loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <LoadingIndicator />
      </div>
    );
  }

  // Show error state
  if (isError) {
    return (
      <ErrorFallback
        error={error as Error}
        resetErrorBoundary={() => refetch()}
      />
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header Section */}
      <div className="flex-shrink-0 p-4 space-y-4 border-b border-slate-200/60 dark:border-zinc-800/50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-sm">
        {/* User Info & Folder */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 dark:from-zinc-600 dark:to-zinc-700 flex items-center justify-center text-white text-sm font-medium shadow-sm">
              {user?.name?.charAt(0)?.toUpperCase() ||
                user?.email?.charAt(0)?.toUpperCase() ||
                'U'}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <Inbox className="h-4 w-4 text-slate-600 dark:text-zinc-400" />
                <h2 className="text-lg font-semibold text-slate-900 dark:text-zinc-100 capitalize tracking-tight">
                  {folder}
                </h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-zinc-500 truncate">
                {activeAccount?.account_mail || 'Select an account'}
              </p>
            </div>
          </div>

          {/* Unread Count Badge */}
          <div className="flex items-center gap-2">
            <div className="px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-zinc-400 bg-slate-100 dark:bg-zinc-800/50 rounded-full border border-slate-200/60 dark:border-zinc-700/50">
              {unreadCount} unread
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800/60 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 transition-all duration-200">
              <Check className="h-4 w-4" />
            </button>
            <button
              onClick={handleRefresh}
              disabled={syncEmailsMutation.isPending || isFetchingNextPage}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800/60 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 disabled:opacity-50 transition-all duration-200"
            >
              <RefreshCw
                className={`h-4 w-4 ${
                  syncEmailsMutation.isPending || isFetchingNextPage
                    ? 'animate-spin'
                    : ''
                }`}
              />
            </button>
            <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800/60 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 transition-all duration-200">
              <MoreHorizontal className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-1">
            <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800/60 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 transition-all duration-200">
              <Search className="h-4 w-4" />
            </button>
            <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800/60 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 transition-all duration-200">
              <Filter className="h-4 w-4" />
            </button>
            <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800/60 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 transition-all duration-200">
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Email List */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300/60 dark:scrollbar-thumb-zinc-700/60 scrollbar-track-transparent">
        {emails.length > 0 ? (
          <div className="divide-y divide-slate-200/60 dark:divide-zinc-800/50">
            {emails.map((email: Email) => (
              <EmailPreview
                key={email.id}
                id={email.id}
                from={{
                  name: email.fromName[0] || 'Unknown',
                  email: email.fromAddress[0] || '',
                }}
                subject={email.subject}
                preview={email.bodyPlain || ''}
                time={new Date(email.emailDate).toLocaleString()}
                isRead={email.flags?.includes('\\Seen') || false}
                isStarred={false}
                hasAttachment={false}
                labels={[]}
                category={email.category}
                priority={email.priority}
                tags={email.tags}
                onClick={() => onSelectEmail(email.id)}
              />
            ))}

            {/* Load More Indicator */}
            <div
              ref={loadMoreRef}
              className="flex items-center justify-center py-8"
            >
              {isFetchingNextPage && <LoadingMoreEmails />}
              {!hasNextPage && !isFetchingNextPage && emails.length > 0 && (
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 px-4 py-2 text-sm text-slate-500 dark:text-zinc-500 bg-slate-50 dark:bg-zinc-900/50 rounded-lg border border-slate-200/60 dark:border-zinc-800/50">
                    <div className="w-1.5 h-1.5 bg-slate-400 dark:bg-zinc-600 rounded-full"></div>
                    <span>All emails loaded</span>
                  </div>
                </div>
              )}
              {hasNextPage && !isFetchingNextPage && (
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 text-xs text-slate-400 dark:text-zinc-600 bg-slate-50/50 dark:bg-zinc-900/30 rounded-md">
                    <span>Scroll for more</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <EmptyMailbox
              message={`Your ${folder} is empty`}
              subMessage="New emails will appear here"
            />
          </div>
        )}
      </div>
    </div>
  );
}