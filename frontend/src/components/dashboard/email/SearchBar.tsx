import React, { useRef, useState, useEffect } from 'react';
import { Search, X, Loader2 } from 'lucide-react';
import { useSearch } from '@/hooks/use-search';
import { Email } from '@/types/email.types';
import { useOnClickOutside } from '@/hooks/use-click-outside';

interface SearchBarProps {
    onSelectEmail: (emailId: string) => void;
}

export function SearchBar({ onSelectEmail }: SearchBarProps) {
    const [inputValue, setInputValue] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);
    const searchResultsRef = useRef<HTMLDivElement>(null);
    
    const {
        searchQuery,
        setSearchQuery,
        isSearchOpen,
        setIsSearchOpen,
        searchResults,
        isLoading,
        isError
    } = useSearch({ enabled: true });

    // Handle clicks outside the search component to close results
    useOnClickOutside([searchResultsRef, inputRef], () => {
        if (isSearchOpen) {
            setIsSearchOpen(false);
        }
    });

    // Handle search input changes
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setInputValue(value);
        
        if (value.length > 2) {
            // Only search if we have at least 3 characters
            setSearchQuery(value);
            setIsSearchOpen(true);
        } else if (value.length === 0) {
            setIsSearchOpen(false);
        }
    };

    // Handle selecting a search result
    const handleSelectEmail = (email: Email) => {
        onSelectEmail(email.id);
        setIsSearchOpen(false);
        setInputValue('');
    };

    // Clear search
    const handleClearSearch = () => {
        setInputValue('');
        setIsSearchOpen(false);
        setSearchQuery('');
        inputRef.current?.focus();
    };

    // Handle keyboard navigation
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Escape') {
            setIsSearchOpen(false);
        }
    };

    return (
        <div className="relative w-full max-w-lg">
            <div className="relative">
                <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    onFocus={() => {
                        if (inputValue.length > 2) {
                            setIsSearchOpen(true);
                        }
                    }}
                    placeholder="Search emails..."
                    className="w-full dark:bg-zinc-800/50 dark:border-zinc-700/50 dark:text-zinc-200 dark:placeholder-zinc-500 
                              bg-slate-100/60 border-slate-300/60 text-slate-900 placeholder-slate-500 rounded-lg 
                              pl-10 pr-10 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 
                              focus:border-blue-500/50 transition-all duration-200 backdrop-blur-sm"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 dark:text-zinc-500 text-slate-500" />
                
                {inputValue && (
                    <button
                        onClick={handleClearSearch}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full 
                                 dark:hover:bg-zinc-700/50 hover:bg-slate-200/60 transition-colors duration-150"
                    >
                        <X className="h-3 w-3 dark:text-zinc-400 text-slate-500" />
                    </button>
                )}
            </div>

            {/* Search Results Dropdown */}
            {isSearchOpen && (
                <div 
                    ref={searchResultsRef}
                    className="absolute top-full mt-1 w-full bg-white dark:bg-zinc-900 rounded-md shadow-lg 
                             border dark:border-zinc-700/50 border-slate-200/60 z-50 max-h-96 overflow-y-auto"
                >
                    {isLoading ? (
                        <div className="flex items-center justify-center p-4">
                            <Loader2 className="h-4 w-4 animate-spin dark:text-zinc-400 text-slate-500 mr-2" />
                            <span className="text-sm dark:text-zinc-400 text-slate-500">Searching...</span>
                        </div>
                    ) : isError ? (
                        <div className="p-4 text-center">
                            <p className="text-sm dark:text-zinc-400 text-slate-500">Error searching emails</p>
                        </div>
                    ) : searchResults.length === 0 ? (
                        <div className="p-4 text-center">
                            <p className="text-sm dark:text-zinc-400 text-slate-500">No results found</p>
                        </div>
                    ) : (
                        <div className="py-2">
                            {searchResults.map((email) => (
                                <div
                                    key={email.id}
                                    onClick={() => handleSelectEmail(email)}
                                    className="px-4 py-2 hover:dark:bg-zinc-800 hover:bg-slate-100 cursor-pointer"
                                >
                                    <div className="flex flex-col">
                                        <div className="flex justify-between items-center">
                                            <span className="font-medium text-sm dark:text-zinc-200 text-slate-800 truncate">
                                                {email.fromName[0] || email.fromAddress[0]}
                                            </span>
                                            <span className="text-xs dark:text-zinc-500 text-slate-500">
                                                {new Date(email.emailDate).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <p className="text-sm dark:text-zinc-400 text-slate-600 truncate mt-1">
                                            {email.subject}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
