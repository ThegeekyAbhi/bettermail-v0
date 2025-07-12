import {
  ArrowLeft,
  Trash2,
  Archive,
  MoreHorizontal,
  FileText,
  Sparkles,
} from 'lucide-react';
import { useEmail } from '@/hooks/use-emails';
import { ErrorFallback, LoadingIndicator } from './ErrorStates';
import { useActiveAccount } from '@/context/ActiveAccountContext';
import { useState, useEffect } from 'react';
import { summarizeEmail } from '@/services/email.service';
import { useMutation } from '@tanstack/react-query';
import { ReplyDialog } from './ReplyDialog';
import { useEmailBodyParser } from '@/hooks/useEmailBodyParser';
import EmailDetailHeader from './EmailDetailParts/EmailDetailHeader';
import EmailDetailMetadata from './EmailDetailParts/EmailDetailMetadata';
import EmailDetailContent from './EmailDetailParts/EmailDetailContent';
import EmailDetailActions from './EmailDetailParts/EmailDetailActions';

interface EmailDetailProps {
  emailId: string;
  onBack: () => void;
}

export function EmailDetail({ emailId, onBack }: EmailDetailProps) {
  const { activeAccount } = useActiveAccount();
  const [activeTab, setActiveTab] = useState<'content' | 'summary'>('content');
  const [isReplyDialogOpen, setIsReplyDialogOpen] = useState(false);

  const {
    data: email,
    isLoading,
    isError,
    error,
  } = useEmail(
    emailId,
    activeAccount?.id?.toString() // Convert to string for API
  );

  const { html, text } = useEmailBodyParser(email?.body);

  const summaryMutation = useMutation({
    mutationFn: () => summarizeEmail(emailId),
    onSuccess: (data) => {
      console.log('Email summary:', data.summary);
    },
    onError: (error) => {
      console.error('Failed to summarize email:', error);
    },
  });

  // Reset summary when email changes
  useEffect(() => {
    summaryMutation.reset();
  }, [emailId]);

  const handleSendReply = async (content: string) => {
    try {
      // TODO: Implement actual reply sending logic
      console.log('Sending reply:', {
        emailId,
        recipientEmail: email?.fromAddress?.[0] || '',
        subject: `Re: ${email?.subject}`,
        content,
      });

      // For now, just show a success message
      // This would typically call an API endpoint to send the email
      alert('Reply sent successfully!');
    } catch (error) {
      console.error('Failed to send reply:', error);
      alert('Failed to send reply. Please try again.');
    }
  };

  if (isLoading) {
    return <LoadingIndicator />;
  }

  if (isError) {
    return <ErrorFallback error={error as Error} />;
  }

  const handleTabClick = (tab: 'content' | 'summary') => {
    if (tab === 'summary' && !summaryMutation.data) {
      summaryMutation.mutate();
    }
    setActiveTab(tab);
  };

  return (
    <div className="flex flex-col h-full bg-card text-card-foreground rounded-lg shadow-lg overflow-hidden">
      <div className="flex items-center p-2 border-b border-border">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-muted">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="flex-grow" />
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-full hover:bg-muted">
            <Archive className="h-5 w-5" />
          </button>
          <button className="p-2 rounded-full hover:bg-muted">
            <Trash2 className="h-5 w-5" />
          </button>
          <button className="p-2 rounded-full hover:bg-muted">
            <MoreHorizontal className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="flex-grow  overflow-y-auto">
        <EmailDetailHeader subject={email?.subject} />
        <EmailDetailMetadata
          from={email?.fromName[0]}
          fromAddress={email?.fromAddress[0]}
          to={email?.toAddress.join(', ')}
          date={
            email?.emailDate
              ? new Date(email.emailDate).toLocaleString()
              : undefined
          }
        />

        <div className="p-4 flex gap-2 border-b border-border">
          <button
            onClick={() => handleTabClick('content')}
            className={`px-4 py-2 text-sm font-medium rounded-md flex items-center gap-2 ${
              activeTab === 'content'
                ? 'bg-primary text-primary-foreground'
                : 'hover:bg-muted'
            }`}
          >
            <FileText className="h-4 w-4" />
            Content
          </button>
          <button
            onClick={() => handleTabClick('summary')}
            className={`px-4 py-2 text-sm font-medium rounded-md flex items-center gap-2 ${
              activeTab === 'summary'
                ? 'bg-primary text-primary-foreground'
                : 'hover:bg-muted'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            AI Summary
          </button>
        </div>

        <div className="p-4">
          {activeTab === 'content' ? (
            <EmailDetailContent html={html} text={text} />
          ) : (
            <div>
              {summaryMutation.isPending && <LoadingIndicator />}
              {summaryMutation.isError && (
                <ErrorFallback error={summaryMutation.error as Error} />
              )}
              {summaryMutation.isSuccess && (
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  {summaryMutation.data.summary}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <EmailDetailActions onReply={() => setIsReplyDialogOpen(true)} />

      {email && (
        <ReplyDialog
          isOpen={isReplyDialogOpen}
          onClose={() => setIsReplyDialogOpen(false)}
          emailId={emailId}
          recipientEmail={email.fromAddress?.[0] || ''}
          subject={email.subject || ''}
          onSend={handleSendReply}
        />
      )}
    </div>
  );
}
