import React from 'react';
import { AlertCircle, RefreshCw, Mail, Wifi, WifiOff, User, Plus } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface ErrorFallbackProps {
    error: Error | null;
    resetErrorBoundary?: () => void;
}

export function ErrorFallback({ error, resetErrorBoundary }: ErrorFallbackProps) {
    return (
        <div className="flex flex-col items-center justify-center h-full p-8 bg-gradient-to-br dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 from-slate-50 via-white to-slate-100">
            <div className="text-center max-w-md">
                <div className="relative mb-6">
                    <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-red-500/20 to-red-600/10 flex items-center justify-center border border-red-500/20">
                        <AlertCircle className="h-8 w-8 text-red-400" />
                    </div>
                    <div className="absolute inset-0 w-16 h-16 mx-auto rounded-full bg-red-500/5 animate-ping" />
                </div>

                <h3 className="text-lg font-semibold dark:text-zinc-100 text-slate-900 mb-3">
                    Something went wrong
                </h3>
                <p className="text-sm dark:text-zinc-400 text-slate-600 mb-6 leading-relaxed">
                    {error?.message || 'An unexpected error occurred while loading your emails.'}
                </p>

                {resetErrorBoundary && (
                    <button
                        onClick={resetErrorBoundary}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r dark:from-zinc-800 dark:to-zinc-700 dark:hover:from-zinc-700 dark:hover:to-zinc-600 dark:text-zinc-100 from-slate-200 to-slate-300 hover:from-slate-300 hover:to-slate-400 text-slate-800 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl border dark:border-zinc-600/50 border-slate-400/50"
                    >
                        <RefreshCw className="h-4 w-4" />
                        Try again
                    </button>
                )}
            </div>
        </div>
    );
}

export function LoadingIndicator() {
    return (
        <div className="flex flex-col h-full bg-gradient-to-br dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 from-slate-50 via-white to-slate-100">
            {/* Header skeleton */}
            <div className="p-4 border-b dark:border-zinc-800/50 border-slate-200/60">
                <div className="flex items-center justify-between mb-4">
                    <Skeleton className="h-6 w-20 dark:bg-zinc-800/60 bg-slate-200/60" />
                    <Skeleton className="h-4 w-16 dark:bg-zinc-800/40 bg-slate-200/40" />
                </div>
                <Skeleton className="h-9 w-full dark:bg-zinc-800/50 bg-slate-200/50 rounded-lg" />
            </div>

            {/* Toolbar skeleton */}
            <div className="p-2 border-b dark:border-zinc-800/50 border-slate-200/60 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Skeleton className="h-8 w-8 dark:bg-zinc-800/50 bg-slate-200/50 rounded-md" />
                    <Skeleton className="h-8 w-8 dark:bg-zinc-800/50 bg-slate-200/50 rounded-md" />
                    <Skeleton className="h-8 w-8 dark:bg-zinc-800/50 bg-slate-200/50 rounded-md" />
                </div>
                <Skeleton className="h-8 w-8 dark:bg-zinc-800/50 bg-slate-200/50 rounded-md" />
            </div>

            {/* Email list skeleton */}
            <div className="flex-grow p-2 space-y-1">
                {Array.from({ length: 8 }).map((_, i) => (
                    <EmailPreviewSkeleton key={i} />
                ))}
            </div>
        </div>
    );
}

function EmailPreviewSkeleton() {
    return (
        <div className="p-4 border-b border-zinc-800/30 hover:bg-zinc-900/30 transition-all duration-200">
            <div className="flex items-start gap-3">
                <Skeleton className="h-10 w-10 rounded-full bg-gradient-to-br from-zinc-800/60 to-zinc-700/40" />

                <div className="flex-grow min-w-0 space-y-2">
                    <div className="flex items-center justify-between">
                        <Skeleton className="h-4 w-32 bg-zinc-800/60" />
                        <Skeleton className="h-3 w-16 bg-zinc-800/40" />
                    </div>

                    <Skeleton className="h-4 w-3/4 bg-zinc-800/50" />
                    <Skeleton className="h-3 w-full bg-zinc-800/30" />
                    <Skeleton className="h-3 w-2/3 bg-zinc-800/20" />
                </div>
            </div>
        </div>
    );
}

export function EmptyMailbox({
    message = 'Your inbox is empty',
    subMessage = 'New emails will appear here'
}: {
    message?: string;
    subMessage?: string;
}) {
    return (
        <div className="flex flex-col items-center justify-center h-full p-8 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950">
            <div className="text-center max-w-sm">
                <div className="relative mb-6">
                    <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-zinc-800/40 to-zinc-700/20 flex items-center justify-center border border-zinc-700/30">
                        <Mail className="h-10 w-10 text-zinc-500" />
                    </div>
                    <div className="absolute inset-0 w-20 h-20 mx-auto rounded-full bg-zinc-700/10 animate-pulse" />
                </div>

                <h3 className="text-lg font-semibold text-zinc-100 mb-3">
                    {message}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                    {subMessage}
                </p>
            </div>
        </div>
    );
}

export function NoAccountsMessage({ onAddAccount }: { onAddAccount: () => void }) {
    return (
        <div className="flex flex-col items-center justify-center h-full p-8 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950">
            <div className="text-center max-w-md">
                <div className="relative mb-6">
                    <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center border border-blue-500/20">
                        <User className="h-10 w-10 text-blue-400" />
                    </div>
                    <div className="absolute inset-0 w-20 h-20 mx-auto rounded-full bg-blue-500/5 animate-pulse" />
                </div>

                <h3 className="text-lg font-semibold text-zinc-100 mb-3">
                    No email accounts found
                </h3>
                <p className="text-sm text-zinc-400 mb-6 leading-relaxed">
                    Add an email account to start using BetterMail and manage all your emails in one place.
                </p>

                <button
                    onClick={onAddAccount}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                    <Plus className="h-4 w-4" />
                    Add Account
                </button>
            </div>
        </div>
    );
}

export function LoadingMoreEmails() {
    return (
        <div className="flex items-center justify-center py-6">
            <div className="flex items-center gap-3 dark:text-zinc-400 text-slate-600">
                <div className="relative">
                    <RefreshCw className="h-5 w-5 animate-spin dark:text-zinc-500 text-slate-500" />
                    <div className="absolute inset-0 h-5 w-5 rounded-full dark:bg-zinc-500/20 bg-slate-400/20 animate-ping" />
                </div>
                <span className="text-sm font-medium">Loading more emails...</span>
                <div className="flex gap-1">
                    <div className="w-1 h-1 dark:bg-zinc-500 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-1 h-1 dark:bg-zinc-500 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-1 h-1 dark:bg-zinc-500 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
            </div>
        </div>
    );
}

export function NetworkError({ onRetry }: { onRetry: () => void }) {
    return (
        <div className="flex flex-col items-center justify-center h-full p-8 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950">
            <div className="text-center max-w-md">
                <div className="relative mb-6">
                    <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-orange-500/20 to-orange-600/10 flex items-center justify-center border border-orange-500/20">
                        <WifiOff className="h-8 w-8 text-orange-400" />
                    </div>
                    <div className="absolute inset-0 w-16 h-16 mx-auto rounded-full bg-orange-500/5 animate-ping" />
                </div>

                <h3 className="text-lg font-semibold text-zinc-100 mb-3">
                    Connection lost
                </h3>
                <p className="text-sm text-zinc-400 mb-6 leading-relaxed">
                    Unable to connect to the server. Please check your internet connection and try again.
                </p>

                <button
                    onClick={onRetry}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-zinc-800 to-zinc-700 hover:from-zinc-700 hover:to-zinc-600 text-zinc-100 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl border border-zinc-600/50"
                >
                    <Wifi className="h-4 w-4" />
                    Reconnect
                </button>
            </div>
        </div>
    );
}
