import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    getImapAccounts,
    addImapAccount,
    updateImapAccount,
    deleteImapAccount,
} from '@/services/email.service';



export const useImapAccounts = () => {
    return useQuery({
        queryKey: ['imapAccounts'],
        queryFn: getImapAccounts,
    });
};

export const useAddImapAccount = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: addImapAccount,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['imapAccounts'] });
        },
    });
};

export const useUpdateImapAccount = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, account }: {
            id: string;
            account: {
                account_mail: string;
                account_pass: string;
                imap_host: string;
                user_port: number;
                tls: boolean;
            }
        }) => updateImapAccount(id, account),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['imapAccounts'] });
        },
    });
};

export const useDeleteImapAccount = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteImapAccount,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['imapAccounts'] });
        },
    });
};
