import React from 'react';
import { ArrowLeft, Star, Reply, Forward, Trash2, Archive, MoreHorizontal, Paperclip, Download, Clock } from 'lucide-react';
import { useEmail } from '@/hooks/use-emails';
import { ErrorFallback, LoadingIndicator } from './ErrorStates';
import { useActiveAccount } from '@/context/ActiveAccountContext';

interface EmailDetailProps {
    emailId: string;
    onBack: () => void;
}

export function EmailDetail({ emailId, onBack }: EmailDetailProps) {
    const { activeAccount } = useActiveAccount();
    const { data: email, isLoading, isError, error } = useEmail(
        emailId,
        activeAccount?.id
    );

    // Show loading state
    if (isLoading) {
        return <LoadingIndicator />;
    }

    // Show error state
    if (isError || !email) {
        return <ErrorFallback error={error as Error || new Error("Email not found")} />;
    }

    if (!activeAccount) {
        return <ErrorFallback error={new Error("No account selected")} />;
    }

    return (
        <div className="flex flex-col h-full bg-slate-950">
            <div className="p-3 border-b border-slate-800 flex items-center justify-between">
                <button
                    onClick={onBack}
                    className="p-1.5 rounded-md hover:bg-slate-800 text-slate-300"
                >
                    <ArrowLeft className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-1">
                    <button className="p-1.5 rounded-md hover:bg-slate-800 text-slate-300">
                        <Archive className="h-4 w-4" />
                    </button>
                    <button className="p-1.5 rounded-md hover:bg-slate-800 text-slate-300">
                        <Trash2 className="h-4 w-4" />
                    </button>
                    <button className="p-1.5 rounded-md hover:bg-slate-800 text-slate-300">
                        <MoreHorizontal className="h-4 w-4" />
                    </button>
                </div>
            </div>

            <div className="p-4 overflow-auto flex-grow">
                <div className="mb-6">
                    <h1 className="text-xl font-medium text-white mb-4">
                        {email.subject}
                    </h1>

                    <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center">
                            <div className="h-8 w-8 rounded-full bg-slate-700 flex items-center justify-center mr-3">
                                <span className="text-sm font-medium text-white">
                                    {email.from.name.charAt(0).toUpperCase()}
                                </span>
                            </div>

                            <div>
                                <div className="flex items-center gap-1">
                                    <span className="font-medium text-white">
                                        {email.from.name}
                                    </span>
                                    <span className="text-xs text-slate-400 ml-2">
                                        {email.from.email}
                                    </span>
                                </div>

                                <div className="text-xs text-slate-400 flex items-center gap-2 mt-1">
                                    <div className="flex items-center gap-1">
                                        <Clock className="h-3 w-3" />
                                        <span>{email.time}</span>
                                    </div>
                                    <span>To: {email.to.join(', ')}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center">
                            <button className="p-1 hover:bg-slate-800 rounded-md">
                                <Star className={`h-4 w-4 ${email.isStarred ? 'text-yellow-400 fill-yellow-400' : 'text-slate-500'}`} />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="prose dark:prose-invert max-w-none mb-6 text-slate-300 text-sm">
                    <div dangerouslySetInnerHTML={{ __html: email.html || email.body || email.text || '' }} />
                </div>

                {email.attachments && email.attachments.length > 0 && (
                    <div className="mt-6 border-t border-slate-800 pt-4">
                        <h3 className="text-sm font-medium text-slate-300 mb-3 flex items-center gap-2">
                            <Paperclip className="h-4 w-4" />
                            Attachments ({email.attachments.length})
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {email.attachments.map((attachment, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-3 p-3 rounded-md border border-slate-800 bg-slate-900"
                                >
                                    <div className="h-8 w-8 bg-blue-900 rounded-md flex items-center justify-center">
                                        <span className="text-xs font-medium text-blue-300">
                                            {attachment.type.toUpperCase()}
                                        </span>
                                    </div>

                                    <div className="flex-grow min-w-0">
                                        <p className="text-sm font-medium text-slate-300 truncate">
                                            {attachment.name}
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            {attachment.size}
                                        </p>
                                    </div>

                                    <button className="p-1.5 hover:bg-slate-800 rounded-md">
                                        <Download className="h-4 w-4 text-slate-400" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <div className="p-4 border-t border-slate-800">
                <div className="flex items-center gap-2">
                    <button className="px-3 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-1 text-sm">
                        <Reply className="h-3.5 w-3.5" />
                        <span>Reply</span>
                    </button>
                    <button className="px-3 py-1.5 bg-slate-800 text-slate-300 rounded-md hover:bg-slate-700 flex items-center gap-1 text-sm">
                        <Forward className="h-3.5 w-3.5" />
                        <span>Forward</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
