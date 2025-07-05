import React, { useState, useRef, useEffect } from 'react';
import { Search, X, Clock, Mail } from 'lucide-react';
import { useSearch } from '@/hooks/use-search';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import type { Email } from '../../types/email.types';

interface SearchBarProps {
    onSelectEmail?: (email: Email) => void;
    className?: string;
    placeholder?: string;
}

export function SearchBar({ 
    onSelectEmail, 
    className = "", 
    placeholder = "Search emails..." 
}: SearchBarProps) {
    const [query, setQuery] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const { 
        searchResults, 
        isLoading, 
        handleSearch,
        clearSearch 
    } = useSearch({ enabled: true });

    useOnClickOutside(containerRef as React.RefObject<HTMLElement>, () => setIsOpen(false));

    // Debounced search
    useEffect(() => {
        if (query.trim().length >= 2) {
            const timeoutId = setTimeout(() => {
                handleSearch(query);
            }, 300);

            return () => clearTimeout(timeoutId);
        }
    }, [query, handleSearch]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setQuery(value);
        setIsOpen(value.trim().length >= 2);
    };

    const handleSelectEmail = (email: Email) => {
        onSelectEmail?.(email);
        setQuery('');
        setIsOpen(false);
        inputRef.current?.blur();
    };

    const handleClear = () => {
        setQuery('');
        setIsOpen(false);
        clearSearch();
        inputRef.current?.focus();
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Escape') {
            setIsOpen(false);
            inputRef.current?.blur();
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diff = now.getTime() - date.getTime();
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        if (days === 0) {
            return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        } else if (days === 1) {
            return 'Yesterday';
        } else if (days < 7) {
            return `${days} days ago`;
        } else {
            return date.toLocaleDateString();
        }
    };

    return (
        <div ref={containerRef} className={`relative ${className}`}>
            <div className="relative">
                <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    placeholder={placeholder}
                    className="w-full dark:bg-zinc-800/50 dark:border-zinc-700/50 dark:text-zinc-200 dark:placeholder-zinc-500 bg-slate-100/60 border-slate-300/60 text-slate-900 placeholder-slate-500 rounded-lg pl-10 pr-10 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200 backdrop-blur-sm"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 dark:text-zinc-500 text-slate-500" />
                {query && (
                    <button
                        onClick={handleClear}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full dark:hover:bg-zinc-700/60 hover:bg-slate-200/60 transition-colors"
                    >
                        <X className="h-3 w-3 dark:text-zinc-400 text-slate-500" />
                    </button>
                )}
            </div>

            {/* Search Results Dropdown */}
            {isOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 dark:bg-zinc-900/95 bg-white/95 backdrop-blur-md rounded-lg border dark:border-zinc-800/50 border-slate-200/60 shadow-xl max-h-96 overflow-y-auto z-50">
                    {isLoading ? (
                        <div className="flex items-center justify-center py-6">
                            <div className="flex items-center gap-3 dark:text-zinc-400 text-slate-600">
                                <Search className="h-4 w-4 animate-pulse" />
                                <span className="text-sm">Searching...</span>
                            </div>
                        </div>
                    ) : searchResults?.length ? (
                        <div className="py-2">
                            <div className="px-3 py-2 text-xs font-medium dark:text-zinc-500 text-slate-500 border-b dark:border-zinc-800/50 border-slate-200/60">
                                {searchResults.length} result{searchResults.length !== 1 ? 's' : ''}
                            </div>
                            {searchResults.map((email) => (
                                <button
                                    key={email.id}
                                    onClick={() => handleSelectEmail(email)}
                                    className="w-full px-3 py-3 text-left dark:hover:bg-zinc-800/60 hover:bg-slate-100/60 transition-colors border-b last:border-b-0 dark:border-zinc-800/30 border-slate-200/30"
                                >
                                    <div className="flex items-start gap-3">
                                        <div className="h-8 w-8 rounded-full bg-gradient-to-br dark:from-zinc-700 dark:to-zinc-600 from-slate-300 to-slate-400 flex items-center justify-center flex-shrink-0">
                                            <span className="text-xs font-medium dark:text-zinc-100 text-slate-700">
                                                {email.fromName[0]?.charAt(0)?.toUpperCase() || email.fromAddress[0]?.charAt(0)?.toUpperCase() || '?'}
                                            </span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="text-sm font-medium dark:text-zinc-200 text-slate-900 truncate">
                                                    {email.fromName[0] || email.fromAddress[0] || 'Unknown'}
                                                </span>
                                                <div className="flex items-center gap-1 text-xs dark:text-zinc-500 text-slate-500">
                                                    <Clock className="h-3 w-3" />
                                                    {formatDate(email.emailDate)}
                                                </div>
                                            </div>
                                            <div className="text-sm font-medium dark:text-zinc-300 text-slate-800 truncate mb-1">
                                                {email.subject || '(No Subject)'}
                                            </div>
                                            <div className="text-xs dark:text-zinc-500 text-slate-600 line-clamp-2">
                                                {email.bodyPlain || 'No preview available'}
                                            </div>
                                        </div>
                                        <Mail className="h-4 w-4 dark:text-zinc-600 text-slate-400 flex-shrink-0" />
                                    </div>
                                </button>
                            ))}
                        </div>
                    ) : query.trim().length >= 2 ? (
                        <div className="flex items-center justify-center py-6">
                            <div className="text-center">
                                <Search className="h-8 w-8 dark:text-zinc-600 text-slate-400 mx-auto mb-2" />
                                <p className="text-sm dark:text-zinc-400 text-slate-600">No emails found</p>
                                <p className="text-xs dark:text-zinc-500 text-slate-500 mt-1">
                                    Try a different search term
                                </p>
                            </div>
                        </div>
                    ) : null}
                </div>
            )}
        </div>
    );
}
