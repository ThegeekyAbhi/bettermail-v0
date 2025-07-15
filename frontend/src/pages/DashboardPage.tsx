import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/dashboard/layout/DashboardLayout';
import { EmailList } from '@/components/dashboard/email/EmailList';
import { EmailDetail } from '@/components/dashboard/email/EmailDetail';
import { useImapAccounts } from '@/hooks/use-imap-accounts';
import { AddAccountModal } from '@/components/dashboard/AddAccountModal';
import { ErrorBoundary } from 'react-error-boundary';
import {
  NoAccountsMessage,
  LoadingIndicator,
} from '@/components/dashboard/email/ErrorStates';
import { useActiveAccount } from '@/context/ActiveAccountContext';
import { useSyncEmails } from '@/hooks/use-emails';
import {
  PanelGroup as ResizablePanelGroup,
  Panel as ResizablePanel,
  PanelResizeHandle as ResizableHandle,
} from 'react-resizable-panels';
import { GripVertical } from 'lucide-react';

export default function DashboardPage() {
  const [selectedEmail, setSelectedEmail] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [folder] = useState<string>('recieved');
  const [label] = useState<string | undefined>(undefined);

  const { data: accounts = [], isLoading: isLoadingAccounts } =
    useImapAccounts();
  const { activeAccount } = useActiveAccount();
  const syncEmailsMutation = useSyncEmails();

  // Sync emails when the active account changes
  useEffect(() => {
    if (activeAccount) {
      syncEmailsMutation.mutate(activeAccount.id);
    }
  }, [activeAccount]);

  const handleSelectEmail = (id: string) => {
    setSelectedEmail(id);
  };

  const handleOpenAddModal = () => setIsAddModalOpen(true);
  const handleCloseAddModal = () => setIsAddModalOpen(false);

  return (
    <DashboardLayout onSelectEmail={handleSelectEmail}>
      <ErrorBoundary
        FallbackComponent={({ error, resetErrorBoundary }) => (
          <div className="flex flex-col items-center justify-center h-full p-8">
            <h2 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-2">
              Something went wrong
            </h2>
            <p className="text-sm text-slate-600 dark:text-zinc-400 mb-4">
              {error.message}
            </p>
            <button
              onClick={resetErrorBoundary}
              className="px-4 py-2 bg-blue-600 text-white rounded-md shadow hover:bg-blue-500"
            >
              Try Again
            </button>
          </div>
        )}
      >
        <div className="h-full w-full">
          {isLoadingAccounts ? (
            <div className="">
              <LoadingIndicator />
            </div>
          ) : accounts.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <NoAccountsMessage onAddAccount={handleOpenAddModal} />
              <AddAccountModal
                isOpen={isAddModalOpen}
                onClose={handleCloseAddModal}
              />
            </div>
          ) : (
            <>
              {/* Mobile View - Stack panels vertically */}
              <div className="lg:hidden h-full">
                {!selectedEmail ? (
                  <div className="h-full">
                    <EmailList
                      onSelectEmail={handleSelectEmail}
                      folder={folder}
                      label={label}
                    />
                  </div>
                ) : (
                  <div className="h-full">
                    <EmailDetail
                      emailId={selectedEmail}
                      onBack={() => setSelectedEmail(null)}
                    />
                  </div>
                )}
              </div>

              {/* Desktop View - Resizable panels */}
              <div className="hidden lg:block h-full">
                <ResizablePanelGroup direction="horizontal" className="h-full">
                  {/* Email List Panel */}
                  <ResizablePanel
                    defaultSize={35}
                    minSize={25}
                    maxSize={50}
                    className="relative"
                  >
                    <div className="h-full bg-gradient-to-br from-slate-50/80 via-white/90 to-slate-100/80 dark:from-zinc-950/90 dark:via-zinc-900/95 dark:to-zinc-950/90 backdrop-blur-sm">
                      <EmailList
                        onSelectEmail={handleSelectEmail}
                        folder={folder}
                        label={label}
                      />
                    </div>
                  </ResizablePanel>

                  {/* Resize Handle */}
                  <ResizableHandle className="group relative w-2 bg-transparent hover:bg-slate-200/60 dark:hover:bg-zinc-800/60 transition-colors duration-200 border-r border-slate-200/60 dark:border-zinc-800/50">
                    <div className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2">
                      <div className="flex h-full items-center justify-center">
                        <GripVertical className="h-4 w-4 text-slate-400 dark:text-zinc-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                      </div>
                    </div>
                    {/* Subtle gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-200/30 to-transparent dark:via-zinc-800/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  </ResizableHandle>

                  {/* Email Detail Panel */}
                  <ResizablePanel
                    defaultSize={65}
                    minSize={50}
                    maxSize={75}
                    className="relative"
                  >
                    <div className="h-full bg-white/95 dark:bg-zinc-950/95 backdrop-blur-sm">
                      {selectedEmail ? (
                        <EmailDetail
                          emailId={selectedEmail}
                          onBack={() => setSelectedEmail(null)}
                        />
                      ) : (
                        <div className="h-full flex items-center justify-center">
                          <div className="text-center space-y-4 max-w-md mx-auto p-8">
                            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-zinc-800 dark:to-zinc-900 flex items-center justify-center">
                              <svg
                                className="w-8 h-8 text-slate-400 dark:text-zinc-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={1.5}
                                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                />
                              </svg>
                            </div>
                            <div className="space-y-2">
                              <h3 className="text-lg font-medium text-slate-900 dark:text-zinc-100">
                                Select an email
                              </h3>
                              <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                                Choose an email from your inbox to view its
                                contents and take actions.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </ResizablePanel>
                </ResizablePanelGroup>
              </div>
            </>
          )}
        </div>
      </ErrorBoundary>
    </DashboardLayout>
  );
}
