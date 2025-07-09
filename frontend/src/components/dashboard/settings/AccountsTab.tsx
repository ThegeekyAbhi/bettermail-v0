import { Mail, Trash2 } from 'lucide-react';
import { useActiveAccount } from '@/context/ActiveAccountContext';
import { useImapAccounts, useDeleteImapAccount } from '@/hooks/use-emails';

export function AccountsTab() {
  const { activeAccount, setActiveAccount } = useActiveAccount();
  const { data: imapAccounts, refetch } = useImapAccounts();
  const deleteAccountMutation = useDeleteImapAccount();

  const handleDeleteAccount = async (accountId: string) => {
    if (confirm('Are you sure you want to delete this email account?')) {
      try {
        await deleteAccountMutation.mutateAsync(accountId);
        if (activeAccount?.id === accountId) {
          setActiveAccount(imapAccounts?.[0] || null);
        }
        refetch();
      } catch (error) {
        console.error('Failed to delete account:', error);
      }
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="dark:bg-zinc-900/30 bg-white p-6 rounded-xl border dark:border-zinc-800/50 border-slate-200/60 shadow-sm">
        <h2 className="text-lg font-semibold dark:text-zinc-100 text-slate-900 mb-6">
          Connected Email Accounts
        </h2>

        <div className="space-y-4">
          {imapAccounts?.map((account) => (
            <div
              key={account.id}
              className="group flex items-center justify-between p-5 dark:bg-zinc-800/30 bg-slate-50/60 rounded-xl border dark:border-zinc-700/30 border-slate-200/30 hover:border-blue-200 dark:hover:border-blue-800/50 transition-all duration-200"
            >
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-500 flex items-center justify-center shadow-md">
                  <Mail className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold dark:text-zinc-100 text-slate-900 text-base">
                    {account.account_mail}
                  </div>
                  <div className="text-sm dark:text-zinc-400 text-slate-600 flex items-center gap-2">
                    <span>
                      {account.imap_host}:{account.user_port}
                    </span>
                    <span>•</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        account.tls
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                          : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                      }`}
                    >
                      {account.tls ? 'TLS Encrypted' : 'Plain'}
                    </span>
                  </div>
                  {activeAccount?.id === account.id && (
                    <div className="text-xs text-blue-600 dark:text-blue-400 font-semibold mt-1 flex items-center gap-1">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      Active Account
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveAccount(account)}
                  disabled={activeAccount?.id === account.id}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    activeAccount?.id === account.id
                      ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 cursor-default'
                      : 'dark:bg-zinc-700/60 dark:hover:bg-zinc-600/60 dark:text-zinc-300 bg-slate-200/60 hover:bg-slate-300/60 text-slate-700 hover:shadow-sm'
                  }`}
                >
                  {activeAccount?.id === account.id ? 'Active' : 'Set Active'}
                </button>
                <button
                  onClick={() => handleDeleteAccount(account.id)}
                  className="p-2 dark:text-red-400 dark:hover:bg-red-900/20 text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}

          {!imapAccounts?.length && (
            <div className="text-center py-12 dark:text-zinc-400 text-slate-600">
              <div className="w-20 h-20 mx-auto mb-4 dark:bg-zinc-800/30 bg-slate-100 rounded-2xl flex items-center justify-center">
                <Mail className="h-10 w-10 opacity-50" />
              </div>
              <h3 className="font-medium text-lg mb-2">No Email Accounts</h3>
              <p className="text-sm">
                Connect your first email account to get started
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
