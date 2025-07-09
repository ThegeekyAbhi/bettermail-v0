import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/dashboard/layout/DashboardLayout';
import { EmailList } from '@/components/dashboard/email/EmailList';
import { EmailDetail } from '@/components/dashboard/email/EmailDetail';
import { useImapAccounts } from '@/hooks/use-imap-accounts';
import { AddAccountModal } from '@/components/dashboard/AddAccountModal';
import {
  NoAccountsMessage,
  LoadingIndicator,
} from '@/components/dashboard/email/ErrorStates';
import { useActiveAccount } from '@/context/ActiveAccountContext';
import { useSyncEmails } from '@/hooks/use-emails';
import type { Email } from '@/types/email.types';

export default function DashboardPage() {
  const [selectedEmail, setSelectedEmail] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [folder, setFolder] = useState<string>('recieved');
  const [label, setLabel] = useState<string | undefined>(undefined);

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

  const handleSelectEmailFromSearch = (email: Email) => {
    setSelectedEmail(email.id);

    // Navigate to the correct folder context based on the email's folder
    if (typeof email.folder === 'string' && email.folder !== folder) {
      setFolder(email.folder);
    }

    // Clear any active label if email is from a different context
    if (typeof email.folder === 'string' && email.folder !== 'labels' && label) {
      setLabel(undefined);
    }
  };

  const handleOpenAddModal = () => setIsAddModalOpen(true);
  const handleCloseAddModal = () => setIsAddModalOpen(false);

  return (
    <DashboardLayout onSelectEmail={handleSelectEmailFromSearch}>
      <div className="h-full flex">
        {isLoadingAccounts ? (
          <LoadingIndicator />
        ) : accounts.length === 0 ? (
          <>
            <NoAccountsMessage onAddAccount={handleOpenAddModal} />
            <AddAccountModal
              isOpen={isAddModalOpen}
              onClose={handleCloseAddModal}
            />
          </>
        ) : (
          <>
            <div
              className={`${
                selectedEmail ? 'hidden lg:block lg:w-2/5' : 'w-full'
              } transition-all duration-300`}
            >
              <EmailList
                onSelectEmail={handleSelectEmail}
                folder={folder}
                label={label}
              />
            </div>

            {selectedEmail && (
              <div
                className={`${
                  selectedEmail ? 'w-full lg:w-3/5' : 'hidden'
                } transition-all duration-300`}
              >
                <EmailDetail
                  emailId={selectedEmail}
                  onBack={() => setSelectedEmail(null)}
                />
              </div>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
