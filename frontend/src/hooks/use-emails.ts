import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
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
            queryClient.invalidateQueries({ queryKey: ['emails'] });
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
