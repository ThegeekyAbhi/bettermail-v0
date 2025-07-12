import { useState, useEffect } from 'react';
import { useImapAccounts } from '@/hooks/use-imap-accounts';
import { Plus } from 'lucide-react';
import { AddAccountModal } from '../AddAccountModal';
import { LoadingIndicator } from './ErrorStates';
import { useActiveAccount } from '@/context/ActiveAccountContext';
import { cn } from '@/lib/utils';

export function AccountSwitcher() {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const { data: accounts = [], isLoading } = useImapAccounts();
    const { activeAccount, setActiveAccount } = useActiveAccount();

    // Set first account as active when accounts are loaded and no active account
    useEffect(() => {
        if (accounts.length > 0 && !activeAccount) {
            setActiveAccount(accounts[0]);
        }
    }, [accounts, activeAccount, setActiveAccount]);

    const openAddModal = () => setIsAddModalOpen(true);
    const closeAddModal = () => setIsAddModalOpen(false);

    // if (isLoading) {
    //     return (
    //         <div className="px-3 py-2">
    //             <LoadingIndicator />
    //         </div>
    //     );
    // }

    return (
        <>
            <div className="flex items-center gap-2 p-2 overflow-x-auto">
                {accounts.map((account) => (
                    <div
                        key={account.id}
                        className={cn(
                            "h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex-shrink-0 flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-105",
                            activeAccount?.id === account.id && "ring-2 ring-blue-400 ring-offset-1 dark:ring-offset-zinc-950 ring-offset-slate-50 shadow-lg"
                        )}
                        onClick={() => setActiveAccount(account)}
                        title={account.account_mail}
                    >
                        <span className="text-sm font-medium text-white">
                            {account.account_mail.charAt(0).toUpperCase()}
                        </span>
                    </div>
                ))}

                <button
                    onClick={openAddModal}
                    className="h-8 w-8 rounded-full dark:bg-zinc-800/60 dark:hover:bg-zinc-700/60 bg-slate-200/60 hover:bg-slate-300/60 flex-shrink-0 flex items-center justify-center transition-all duration-200 hover:scale-105 border dark:border-zinc-700/50 border-slate-300/50"
                    title="Add email account"
                >
                    <Plus className="h-4 w-4 dark:text-zinc-400 text-slate-600" />
                </button>
            </div>

            <AddAccountModal isOpen={isAddModalOpen} onClose={closeAddModal} />
        </>
    );
}
