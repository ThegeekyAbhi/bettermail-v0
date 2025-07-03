import { AlertTriangle, RefreshCcw } from 'lucide-react';

interface ErrorFallbackProps {
    error: Error | null;
    resetErrorBoundary?: () => void;
}

export function ErrorFallback({ error, resetErrorBoundary }: ErrorFallbackProps) {
    return (
        <div className="h-full flex flex-col items-center justify-center p-6 text-center">
            <div className="mb-4 h-12 w-12 bg-red-900/30 rounded-full flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-red-500" />
            </div>
            <h2 className="text-xl font-medium text-white mb-2">Something went wrong</h2>
            <p className="text-slate-400 mb-4 max-w-md">
                {error?.message || 'An error occurred while fetching data. Please try again.'}
            </p>
            {resetErrorBoundary && (
                <button
                    onClick={resetErrorBoundary}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-md"
                >
                    <RefreshCcw className="h-4 w-4" />
                    <span>Retry</span>
                </button>
            )}
        </div>
    );
}

export function EmptyMailbox({ message = 'Your inbox is empty', subMessage = 'New emails will appear here' }) {
    return (
        <div className="h-full flex flex-col items-center justify-center p-6 text-center">
            <div className="mb-4 h-12 w-12 bg-slate-800 rounded-full flex items-center justify-center">
                <svg className="h-6 w-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            </div>
            <h2 className="text-xl font-medium text-white mb-2">{message}</h2>
            <p className="text-slate-400">{subMessage}</p>
        </div>
    );
}

export function NoAccountsMessage({ onAddAccount }: { onAddAccount: () => void }) {
    return (
        <div className="h-full flex flex-col items-center justify-center p-6 text-center">
            <div className="mb-4 h-12 w-12 bg-slate-800 rounded-full flex items-center justify-center">
                <svg className="h-6 w-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
            </div>
            <h2 className="text-xl font-medium text-white mb-2">No email accounts found</h2>
            <p className="text-slate-400 mb-6">Add an email account to start using BetterMail</p>
            <button
                onClick={onAddAccount}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
                Add Account
            </button>
        </div>
    );
}

export function LoadingIndicator() {
    return (
        <div className="h-full flex flex-col items-center justify-center">
            <div className="h-10 w-10">
                <div className="h-full w-full border-4 border-t-blue-500 border-slate-700 rounded-full animate-spin"></div>
            </div>
            <p className="mt-4 text-slate-400">Loading...</p>
        </div>
    );
}
