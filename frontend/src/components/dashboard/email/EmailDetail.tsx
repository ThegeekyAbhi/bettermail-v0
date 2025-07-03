import { ArrowLeft, Star, Reply, Forward, Trash2, Archive, MoreHorizontal, Clock, FileText, Sparkles } from 'lucide-react';
import { useEmail } from '@/hooks/use-emails';
import { ErrorFallback, LoadingIndicator } from './ErrorStates';
import { useActiveAccount } from '@/context/ActiveAccountContext';
import { useState } from 'react';
import { summarizeEmail } from '@/services/email.service';
import { useMutation } from '@tanstack/react-query';

interface EmailDetailProps {
    emailId: string;
    onBack: () => void;
}

export function EmailDetail({ emailId, onBack }: EmailDetailProps) {
    const { activeAccount } = useActiveAccount();
    const [activeTab, setActiveTab] = useState<'content' | 'summary'>('content');
    const { data: email, isLoading, isError, error } = useEmail(
        emailId,
        activeAccount?.id?.toString() // Convert to string for API
    );

    const summaryMutation = useMutation({
        mutationFn: () => summarizeEmail(emailId),
        onSuccess: (data) => {
            console.log('Email summary:', data.summary);
        },
        onError: (error) => {
            console.error('Failed to summarize email:', error);
        }
    });

    // Parse and clean email body
    const parseEmailBody = (body: string | undefined) => {
        if (!body) return '';

        // Remove script tags for security
        const cleanBody = body.replace(/<script[^>]*>.*?<\/script>/gi, '');

        // Add responsive styles for better mobile display
        const responsiveBody = cleanBody.replace(
            /<body[^>]*>/gi,
            '<body style="font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; color: inherit; max-width: 100%; word-wrap: break-word;">'
        );

        return responsiveBody;
    };

    const handleSummarize = () => {
        if (activeTab === 'summary' && !summaryMutation.data && !summaryMutation.isPending) {
            summaryMutation.mutate();
        }
        setActiveTab('summary');
    };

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
        <div className="flex flex-col h-full bg-gradient-to-br dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 from-slate-50 via-white to-slate-100">
            <div className="p-4 border-b dark:border-zinc-800/50 border-slate-200/60 flex items-center justify-between backdrop-blur-sm">
                <button
                    onClick={onBack}
                    className="p-2 rounded-lg dark:hover:bg-zinc-800/60 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-all duration-200"
                >
                    <ArrowLeft className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-1">
                    <button className="p-2 rounded-lg dark:hover:bg-zinc-800/60 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-all duration-200">
                        <Archive className="h-4 w-4" />
                    </button>
                    <button className="p-2 rounded-lg dark:hover:bg-zinc-800/60 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-all duration-200">
                        <Trash2 className="h-4 w-4" />
                    </button>
                    <button className="p-2 rounded-lg dark:hover:bg-zinc-800/60 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-all duration-200">
                        <MoreHorizontal className="h-4 w-4" />
                    </button>
                </div>
            </div>

            <div className="p-4 overflow-auto flex-grow">
                <div className="mb-6">
                    <h1 className="text-xl font-semibold dark:text-zinc-100 text-slate-900 mb-4 leading-tight">
                        {email.subject}
                    </h1>

                    <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br dark:from-zinc-700 dark:to-zinc-600 from-slate-300 to-slate-400 flex items-center justify-center mr-3 border dark:border-zinc-600/50 border-slate-400/50">
                                <span className="text-sm font-medium dark:text-zinc-100 text-slate-700">
                                    {email.fromName[0]?.charAt(0)?.toUpperCase() || '?'}
                                </span>
                            </div>

                            <div>
                                <div className="flex items-center gap-2">
                                    <span className="font-medium dark:text-zinc-100 text-slate-900">
                                        {email.fromName[0] || 'Unknown'}
                                    </span>
                                    <span className="text-xs dark:text-zinc-500 dark:bg-zinc-800/50 text-slate-600 bg-slate-200/60 px-2 py-1 rounded-md">
                                        {email.fromAddress[0] || ''}
                                    </span>
                                </div>

                                <div className="text-xs dark:text-zinc-400 text-slate-600 flex items-center gap-3 mt-2">
                                    <div className="flex items-center gap-1">
                                        <Clock className="h-3 w-3" />
                                        <span>{new Date(email.emailDate).toLocaleString()}</span>
                                    </div>
                                    <span>To: {email.toAddress?.join(', ') || ''}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center">
                            <button className="p-2 dark:hover:bg-zinc-800/60 hover:bg-slate-100 rounded-lg transition-all duration-200">
                                <Star className="h-4 w-4 dark:text-zinc-500 dark:hover:text-zinc-400 text-slate-500 hover:text-slate-600" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Tab Navigation */}
                <div className="flex items-center gap-1 mb-4 dark:bg-zinc-900/30 bg-slate-100/60 p-1 rounded-lg">
                    <button
                        onClick={() => setActiveTab('content')}
                        className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${activeTab === 'content'
                                ? 'dark:bg-zinc-800/60 dark:text-zinc-100 bg-white text-slate-900 shadow-sm'
                                : 'dark:text-zinc-400 dark:hover:text-zinc-200 text-slate-600 hover:text-slate-900'
                            }`}
                    >
                        <FileText className="h-4 w-4" />
                        Content
                    </button>
                    <button
                        onClick={handleSummarize}
                        className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${activeTab === 'summary'
                                ? 'dark:bg-zinc-800/60 dark:text-zinc-100 bg-white text-slate-900 shadow-sm'
                                : 'dark:text-zinc-400 dark:hover:text-zinc-200 text-slate-600 hover:text-slate-900'
                            }`}
                    >
                        <Sparkles className="h-4 w-4" />
                        Summary
                        {summaryMutation.isPending && (
                            <div className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />
                        )}
                    </button>
                </div>

                {/* Tab Content */}
                {activeTab === 'content' ? (
                    <div className="prose prose-zinc dark:prose-invert max-w-none mb-6 text-sm dark:bg-zinc-900/30 bg-slate-100/40 p-4 rounded-lg border dark:border-zinc-800/50 border-slate-200/60">
                        <div
                            dangerouslySetInnerHTML={{ __html: parseEmailBody(email.body) }}
                            className="email-content"
                            style={{
                                maxWidth: '100%',
                                overflowWrap: 'break-word',
                                wordBreak: 'break-word'
                            }}
                        />
                    </div>
                ) : (
                    <div className="dark:bg-zinc-900/30 bg-slate-100/40 p-4 rounded-lg border dark:border-zinc-800/50 border-slate-200/60 mb-6">
                        {summaryMutation.isPending ? (
                            <div className="flex items-center justify-center py-8">
                                <div className="flex items-center gap-3 dark:text-zinc-400 text-slate-600">
                                    <Sparkles className="h-5 w-5 animate-pulse" />
                                    <span className="text-sm">Generating summary...</span>
                                </div>
                            </div>
                        ) : summaryMutation.data ? (
                            <div className="space-y-3">
                                <h3 className="font-medium dark:text-zinc-100 text-slate-900 flex items-center gap-2">
                                    <Sparkles className="h-4 w-4" />
                                    AI Summary
                                </h3>
                                <p className="text-sm dark:text-zinc-300 text-slate-700 leading-relaxed">
                                    {summaryMutation.data.summary}
                                </p>
                            </div>
                        ) : summaryMutation.isError ? (
                            <div className="text-center py-8">
                                <p className="text-sm dark:text-zinc-400 text-slate-600 mb-2">
                                    Failed to generate summary
                                </p>
                                <button
                                    onClick={() => summaryMutation.mutate()}
                                    className="text-sm text-blue-500 hover:text-blue-400 transition-colors"
                                >
                                    Try again
                                </button>
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <p className="text-sm dark:text-zinc-400 text-slate-600">
                                    Click to generate AI summary
                                </p>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <div className="p-4 border-t dark:border-zinc-800/50 border-slate-200/60 dark:bg-zinc-900/30 bg-slate-100/40">
                <div className="flex items-center gap-2">
                    <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-lg transition-all duration-200 flex items-center gap-2 text-sm font-medium shadow-lg">
                        <Reply className="h-4 w-4" />
                        <span>Reply</span>
                    </button>
                    <button className="px-4 py-2 dark:bg-zinc-800/60 dark:hover:bg-zinc-700/60 dark:text-zinc-300 bg-slate-200/60 hover:bg-slate-300/60 text-slate-700 rounded-lg transition-all duration-200 flex items-center gap-2 text-sm font-medium border dark:border-zinc-700/50 border-slate-300/50">
                        <Forward className="h-4 w-4" />
                        <span>Forward</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
