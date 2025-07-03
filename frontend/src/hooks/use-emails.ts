import { useQuery, useMutation, useQueryClient, useInfiniteQuery } from '@tanstack/react-query';
import {
    getEmails,
    getEmailById,
    syncEmails,
    searchEmails,
    startImapListener,
} from '@/services/email.service';


export const useEmails = (params: {
    folder?: string;
    label?: string;
    isStarred?: boolean;
    page?: number;
    limit?: number;
    accountId?: string;
}) => {
    const { folder = 'inbox', label, isStarred, page = 1, limit = 20, accountId } = params;

    return useQuery({
        queryKey: ['emails', folder, label, isStarred, page, limit, accountId],
        queryFn: () => getEmails({ folder, label, isStarred, page, limit, accountId }),
        enabled: !!accountId, // Only fetch emails if we have an accountId
    });
};

export const useInfiniteEmails = (params: {
    folder?: string;
    label?: string;
    isStarred?: boolean;
    limit?: number;
    accountId?: string;
}) => {
    const { folder = 'inbox', label, isStarred, limit = 20, accountId } = params;

    return useInfiniteQuery({
        queryKey: ['emails-infinite', folder, label, isStarred, limit, accountId],
        queryFn: ({ pageParam }) => getEmails({
            folder,
            label,
            isStarred,
            limit,
            accountId,
            cursor: pageParam
        }),
        getNextPageParam: (lastPage) => {
            return lastPage.hasMore ? lastPage.nextCursor : undefined;
        },
        enabled: !!accountId,
        initialPageParam: undefined as string | undefined,
    });
};

export const useEmail = (id: string | null, accountId?: string) => {
    return useQuery({
        queryKey: ['email', id, accountId],
        queryFn: () => getEmailById(id!, accountId),
        enabled: !!id && !!accountId, // Only run the query if we have both an ID and accountId
    });
};

export const useSyncEmails = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (accountId: string) => syncEmails(accountId),
        onSuccess: () => {
            // Invalidate both regular and infinite email queries
            queryClient.invalidateQueries({ queryKey: ['emails'] });
            queryClient.invalidateQueries({ queryKey: ['emails-infinite'] });
        },
    });
};

export const useStartImapListener = () => {
    return useMutation({
        mutationFn: startImapListener,
    });
};

export const useSearchEmails = () => {
    return useMutation({
        mutationFn: (query: string) => searchEmails(query),
    });
};
