import { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, Loader2 } from 'lucide-react';
import { AISuggestions } from './AISuggestions';
import { sendEmail } from '@/services/email.service';
import { toast } from 'sonner';

interface ReplyDialogProps {
  isOpen: boolean;
  onClose: () => void;
  emailId: string;
  recipientEmail: string;
  subject: string;
  onSend: (content: string) => void;
}

export function ReplyDialog({
  isOpen,
  onClose,
  emailId,
  recipientEmail,
  subject,
  onSend,
}: ReplyDialogProps) {
  const [replyContent, setReplyContent] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 300)}px`;
    }
  }, [replyContent]);

  // Focus textarea when dialog opens
  useEffect(() => {
    if (isOpen && textareaRef.current) {
      setTimeout(() => {
        textareaRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  const handleSend = async () => {
    if (replyContent.trim() && !isSending) {
      setIsSending(true);
      try {
        await sendEmail({
          to: recipientEmail,
          subject: `Re: ${subject}`,
          content: replyContent.trim(),
        });

        toast.success('Email sent successfully!');
        onSend(replyContent.trim());
        setReplyContent('');
        onClose();
      } catch (error) {
        console.error('Failed to send email:', error);
        toast.error('Failed to send email. Please try again.');
      } finally {
        setIsSending(false);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleSend();
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setReplyContent(suggestion);
    setShowSuggestions(false);
  };

  const toggleSuggestions = () => {
    setShowSuggestions(!showSuggestions);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Dialog */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          className="relative w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border dark:border-zinc-800/50 border-slate-200/60 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b dark:border-zinc-800/50 border-slate-200/60">
            <div>
              <h2 className="text-lg font-semibold dark:text-zinc-100 text-slate-900">
                Reply to {recipientEmail}
              </h2>
              <p className="text-sm dark:text-zinc-400 text-slate-600 mt-1">
                Re: {subject}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg dark:hover:bg-zinc-800/60 hover:bg-slate-100 transition-colors"
            >
              <X className="h-5 w-5 dark:text-zinc-400 text-slate-600" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-4">
            {/* Compose Area */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium dark:text-zinc-200 text-slate-900">
                  Your Reply
                </label>
                <button
                  onClick={toggleSuggestions}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                >
                  <Sparkles className="h-4 w-4" />
                  {showSuggestions ? 'Hide' : 'AI Suggestions'}
                </button>
              </div>

              <textarea
                ref={textareaRef}
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Type your reply..."
                className="w-full min-h-[200px] max-h-[300px] resize-none dark:bg-zinc-800/30 dark:text-zinc-200 bg-slate-50/60 text-slate-900 border dark:border-zinc-700/50 border-slate-300/60 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all placeholder-slate-500 dark:placeholder-zinc-500"
              />
            </div>

            {/* AI Suggestions */}
            {showSuggestions && (
              <div className="border-t dark:border-zinc-800/50 border-slate-200/60 pt-4">
                <AISuggestions
                  emailId={emailId}
                  onSuggestionClick={handleSuggestionClick}
                />
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between p-6 border-t dark:border-zinc-800/50 border-slate-200/60 dark:bg-zinc-900/50 bg-slate-50/50">
            <div className="text-xs dark:text-zinc-500 text-slate-500">
              Press Ctrl+Enter to send
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 dark:text-zinc-400 dark:hover:text-zinc-200 text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleSend}
                disabled={!replyContent.trim() || isSending}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 disabled:from-blue-400 disabled:to-blue-400 text-white rounded-lg transition-all duration-200 flex items-center gap-2 text-sm font-medium shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Reply
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
