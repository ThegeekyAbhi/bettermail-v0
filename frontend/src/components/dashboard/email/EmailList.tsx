import { useState } from 'react';
import { EmailPreview } from './EmailPreview';
import { Search, RefreshCw, ChevronDown, Check, MoreHorizontal } from 'lucide-react';
import { useEmails, useSyncEmails } from '@/hooks/use-emails';
import { ErrorFallback, EmptyMailbox, LoadingIndicator } from './ErrorStates';
import type { Email } from '@/types/email.types';
import { useActiveAccount } from '@/context/ActiveAccountContext';

interface EmailListProps {
    onSelectEmail: (id: string) => void;
    folder?: string;
    label?: string;
}

export function EmailList({
    onSelectEmail,
    folder = 'inbox',
    label
}: EmailListProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const syncEmailsMutation = useSyncEmails();
    const { activeAccount } = useActiveAccount();

    // Fetch emails
    const {
        data,
        isLoading,
        isError,
        error,
        refetch,
        isRefetching,
    } = useEmails({
        folder,
        label,
        accountId: activeAccount?.id
    });

    const emails = data?.emails || [];

    // Handle refresh
    const handleRefresh = async () => {
        if (!activeAccount) {
            console.error("No active account to refresh.");
            // TODO: Maybe show a toast to the user
            return;
        }
        try {
            // Pass the accountId to the mutation
            await syncEmailsMutation.mutateAsync(activeAccount.id.toString());
            refetch(); // Refetch the email list after sync
        } catch (err) {
            console.error('Failed to sync emails:', err);
        }
    };

    // Filter emails based on search query
    const filteredEmails = emails.filter((email: Email) =>
        email.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        email.from.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (email.text && email.text.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const unreadCount = filteredEmails.filter((e: Email) => !e.isRead).length;

    // Show loading state
    if (isLoading) {
        return <LoadingIndicator />;
    }

    // Show error state
    if (isError) {
        return <ErrorFallback error={error as Error} resetErrorBoundary={() => refetch()} />;
    }

    return (
        <div className="flex flex-col h-full border-r border-slate-800">
            <div className="p-4 border-b border-slate-800">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-medium text-white capitalize">{folder}</h2>
                    <div className="text-sm text-slate-400">{unreadCount} unread</div>
                </div>

                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search emails..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 rounded-md border border-slate-700 bg-slate-800 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                </div>
            </div>

            <div className="p-2 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <button className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-slate-200">
                        <Check className="h-4 w-4" />
                    </button>
                    <button
                        onClick={handleRefresh}
                        disabled={syncEmailsMutation.isPending || isRefetching}
                        className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-slate-200 disabled:opacity-50"
                    >
                        <RefreshCw className={`h-4 w-4 ${(syncEmailsMutation.isPending || isRefetching) ? 'animate-spin' : ''}`} />
                    </button>
                    <button className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-slate-200">
                        <MoreHorizontal className="h-4 w-4" />
                    </button>
                </div>

                <div className="flex items-center gap-1">
                    <button className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-slate-200">
                        <ChevronDown className="h-4 w-4" />
                    </button>
                </div>
            </div>

            <div className="flex-grow overflow-auto">
                {filteredEmails.length > 0 ? (
                    filteredEmails.map((email: Email) => (
                        <EmailPreview
                            key={email.id}
                            id={email.id}
                            from={email.from}
                            subject={email.subject}
                            preview={email.text || ''}
                            time={email.time}
                            isRead={email.isRead}
                            isStarred={email.isStarred}
                            hasAttachment={email.hasAttachment}
                            labels={email.labels || []}
                            onClick={() => onSelectEmail(email.id)}
                        />
                    ))
                ) : (
                    <EmptyMailbox
                        message={searchQuery ? 'No emails match your search' : `Your ${folder} is empty`}
                        subMessage={searchQuery ? 'Try a different search term' : 'New emails will appear here'}
                    />
                )}
            </div>
        </div>
    );
}
