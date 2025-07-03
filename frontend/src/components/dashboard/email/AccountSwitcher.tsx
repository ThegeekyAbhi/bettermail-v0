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

    if (isLoading) {
        return (
            <div className="px-3 py-2">
                <LoadingIndicator />
            </div>
        );
    }

    return (
        <>
            <div className="flex items-center gap-2 p-2 overflow-x-auto">
                {accounts.map((account) => (
                    <div
                        key={account.id}
                        className={cn(
                            "h-8 w-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex-shrink-0 flex items-center justify-center cursor-pointer",
                            activeAccount?.id === account.id && "ring-2 ring-white ring-offset-1 ring-offset-slate-950"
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
                    className="h-8 w-8 rounded-full bg-slate-800 flex-shrink-0 flex items-center justify-center hover:bg-slate-700 transition-colors"
                    title="Add email account"
                >
                    <Plus className="h-4 w-4 text-slate-400" />
                </button>
            </div>

            <AddAccountModal isOpen={isAddModalOpen} onClose={closeAddModal} />
        </>
    );
}
