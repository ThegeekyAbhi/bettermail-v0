import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { searchEmails } from '@/services/email.service';
import type { Email } from '../types/email.types';

interface UseSearchProps {
    enabled?: boolean;
}

export function useSearch({ enabled = false }: UseSearchProps = {}) {
    const [searchQuery, setSearchQuery] = useState('');
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    const { 
        data: searchResults,
        isLoading,
        isError,
        error,
        refetch
    } = useQuery({
        queryKey: ['emailSearch', searchQuery],
        queryFn: () => searchEmails(searchQuery),
        enabled: enabled && searchQuery.length > 0, // Only run if search is enabled and query exists
        staleTime: 5 * 60 * 1000, // 5 minutes
    });

    const handleSearch = (query: string) => {
        setSearchQuery(query);
        if (query.length > 0) {
            refetch();
        }
    };

    const clearSearch = () => {
        setSearchQuery('');
        setIsSearchOpen(false);
    };

    return {
        searchQuery,
        setSearchQuery,
        isSearchOpen,
        setIsSearchOpen,
        handleSearch,
        clearSearch,
        searchResults: searchResults?.results || [],
        isLoading,
        isError,
        error
    };
}
