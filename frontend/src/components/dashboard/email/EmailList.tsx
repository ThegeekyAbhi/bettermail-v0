import { useState, useEffect, useRef, useCallback } from 'react';
import { EmailPreview } from './EmailPreview';
import {
  RefreshCw,
  ChevronDown,
  Check,
  MoreHorizontal,
  User,
  Inbox,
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
      rootMargin: '200px', // Increased rootMargin for earlier loading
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
    return <LoadingIndicator />;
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
    <div className="flex flex-col h-full border-r dark:border-zinc-800/50 border-slate-200/60 bg-gradient-to-br dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 from-slate-50 via-white to-slate-100">
      {/* Header with User Info */}
      <div className="p-3 sm:p-4 border-b dark:border-zinc-800/50 border-slate-200/60 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <div className="flex items-center justify-center gap-2 sm:gap-3">
            {/* User Avatar */}
            <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-slate-600 dark:bg-zinc-600 flex items-center justify-center text-white text-sm font-medium flex-shrink-0">
              {user?.name?.charAt(0)?.toUpperCase() ||
                user?.email?.charAt(0)?.toUpperCase() ||
                'U'}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <Inbox className="h-4 w-4 dark:text-zinc-400 text-slate-600" />
                <h2 className="text-lg sm:text-xl font-semibold dark:text-zinc-100 text-slate-900 capitalize tracking-tight truncate">
                  {folder}
                </h2>
              </div>
              <p className="text-xs dark:text-zinc-500 text-slate-500 truncate">
                {activeAccount?.account_mail || 'Select an account'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <div className="text-xs sm:text-sm dark:text-zinc-400 dark:bg-zinc-800/30 text-slate-600 bg-slate-200/60 px-2 py-1 rounded-md whitespace-nowrap">
              {unreadCount} unread
            </div>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="p-2 sm:p-3 border-b dark:border-zinc-800/50 border-slate-200/60 flex items-center justify-between backdrop-blur-sm">
        <div className="flex items-center gap-1 sm:gap-2">
          <button className="p-2 rounded-lg dark:hover:bg-zinc-800/60 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-all duration-200 touch-target">
            <Check className="h-4 w-4" />
          </button>
          <button
            onClick={handleRefresh}
            disabled={syncEmailsMutation.isPending || isFetchingNextPage}
            className="p-2 rounded-lg dark:hover:bg-zinc-800/60 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 disabled:opacity-50 transition-all duration-200 touch-target"
          >
            <RefreshCw
              className={`h-4 w-4 ${
                syncEmailsMutation.isPending || isFetchingNextPage
                  ? 'animate-spin'
                  : ''
              }`}
            />
          </button>
          <button className="p-2 rounded-lg dark:hover:bg-zinc-800/60 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-all duration-200 touch-target">
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button className="p-2 rounded-lg dark:hover:bg-zinc-800/60 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-all duration-200 touch-target">
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex-grow overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-zinc-700 scrollbar-track-transparent">
        {emails.length > 0 ? (
          <>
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
                isStarred={false} // Not available in API response
                hasAttachment={false} // Not available in API response
                labels={[]} // Not available in API response
                category={email.category}
                priority={email.priority}
                tags={email.tags}
                onClick={() => onSelectEmail(email.id)}
              />
            ))}

            {/* Load more trigger */}
            <div
              ref={loadMoreRef}
              className="min-h-[80px] flex items-center justify-center"
            >
              {isFetchingNextPage && <LoadingMoreEmails />}
              {!hasNextPage && !isFetchingNextPage && emails.length > 0 && (
                <div className="text-zinc-500 text-sm py-6 text-center">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-800/30 rounded-lg border border-zinc-700/30">
                    <div className="w-2 h-2 bg-zinc-600 rounded-full"></div>
                    <span>All emails loaded</span>
                  </div>
                </div>
              )}
              {hasNextPage && !isFetchingNextPage && (
                <div className="text-zinc-500 text-sm py-4 text-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-zinc-800/20 rounded-md text-xs">
                    <span>Scroll to load more</span>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <EmptyMailbox
            message={`Your ${folder} is empty`}
            subMessage={'New emails will appear here'}
          />
        )}
      </div>
    </div>
  );
}
