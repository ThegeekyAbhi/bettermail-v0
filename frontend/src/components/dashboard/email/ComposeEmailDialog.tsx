import { useState, useRef, useEffect } from 'react';
import { X, Send, Loader2, Paperclip, FileText } from 'lucide-react';
import { sendEmail } from '@/services/email.service';
import { toast } from 'sonner';

interface ComposeEmailDialogProps {
  isOpen: boolean;
  onClose: () => void;
  accountId?: string;
}

export function ComposeEmailDialog({
  isOpen,
  onClose,
  accountId,
}: ComposeEmailDialogProps) {
  const [to, setTo] = useState('');
  const [cc, setCc] = useState('');
  const [bcc, setBcc] = useState('');
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [showCC, setShowCC] = useState(false);
  const [showBCC, setShowBCC] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [attachments, setAttachments] = useState<File[]>([]);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const toRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 300)}px`;
    }
  }, [content]);

  // Focus 'to' field when dialog opens
  useEffect(() => {
    if (isOpen && toRef.current) {
      setTimeout(() => {
        toRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  const handleSend = async () => {
    if (!to.trim() || !subject.trim() || !content.trim() || isSending) {
      return;
    }

    setIsSending(true);
    try {
      await sendEmail({
        to: to.trim(),
        cc: cc.trim() || undefined,
        bcc: bcc.trim() || undefined,
        subject: subject.trim(),
        content: content.trim(),
        accountId,
      });

      toast.success('Email sent successfully!');

      // Reset form
      setTo('');
      setCc('');
      setBcc('');
      setSubject('');
      setContent('');
      setShowCC(false);
      setShowBCC(false);
      setAttachments([]);

      onClose();
    } catch (error) {
      console.error('Failed to send email:', error);
      toast.error('Failed to send email. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleSend();
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setAttachments((prev) => [...prev, ...files]);
  };

  const removeAttachment = (index: number) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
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
      <div className="flex min-h-full items-center justify-center p-2 sm:p-4">
        <div
          className="relative w-full max-w-3xl bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border dark:border-zinc-800/50 border-slate-200/60 overflow-hidden max-h-[90vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b dark:border-zinc-800/50 border-slate-200/60 flex-shrink-0">
            <div>
              <h2 className="text-lg font-semibold dark:text-zinc-100 text-slate-900">
                Compose Email
              </h2>
              <p className="text-sm dark:text-zinc-400 text-slate-600 mt-1">
                Send a new email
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
          <div className="p-4 sm:p-6 space-y-4 overflow-y-auto flex-1">
            {/* Recipients */}
            <div className="space-y-3">
              {/* To field */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                <label className="text-sm font-medium dark:text-zinc-200 text-slate-900 sm:w-12 flex-shrink-0">
                  To:
                </label>
                <input
                  ref={toRef}
                  type="email"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder="recipient@example.com"
                  className="flex-1 text-sm dark:bg-zinc-800/30 dark:text-zinc-200 bg-slate-50/60 text-slate-900 border dark:border-zinc-700/50 border-slate-300/60 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all placeholder-slate-500 dark:placeholder-zinc-500"
                />
                <div className="flex items-center gap-1 sm:gap-2">
                  {!showCC && (
                    <button
                      onClick={() => setShowCC(true)}
                      className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      CC
                    </button>
                  )}
                  {!showBCC && (
                    <button
                      onClick={() => setShowBCC(true)}
                      className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      BCC
                    </button>
                  )}
                </div>
              </div>

              {/* CC field */}
              {showCC && (
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                  <label className="text-sm font-medium dark:text-zinc-200 text-slate-900 sm:w-12 flex-shrink-0">
                    CC:
                  </label>
                  <input
                    type="email"
                    value={cc}
                    onChange={(e) => setCc(e.target.value)}
                    placeholder="cc@example.com"
                    className="flex-1 text-sm dark:bg-zinc-800/30 dark:text-zinc-200 bg-slate-50/60 text-slate-900 border dark:border-zinc-700/50 border-slate-300/60 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all placeholder-slate-500 dark:placeholder-zinc-500"
                  />
                  <button
                    onClick={() => {
                      setShowCC(false);
                      setCc('');
                    }}
                    className="p-1 rounded-lg dark:hover:bg-zinc-800/60 hover:bg-slate-100 transition-colors self-end sm:self-center"
                  >
                    <X className="h-3 w-3 dark:text-zinc-400 text-slate-600" />
                  </button>
                </div>
              )}

              {/* BCC field */}
              {showBCC && (
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                  <label className="text-sm font-medium dark:text-zinc-200 text-slate-900 sm:w-12 flex-shrink-0">
                    BCC:
                  </label>
                  <input
                    type="email"
                    value={bcc}
                    onChange={(e) => setBcc(e.target.value)}
                    placeholder="bcc@example.com"
                    className="flex-1 text-sm dark:bg-zinc-800/30 dark:text-zinc-200 bg-slate-50/60 text-slate-900 border dark:border-zinc-700/50 border-slate-300/60 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all placeholder-slate-500 dark:placeholder-zinc-500"
                  />
                  <button
                    onClick={() => {
                      setShowBCC(false);
                      setBcc('');
                    }}
                    className="p-1 rounded-lg dark:hover:bg-zinc-800/60 hover:bg-slate-100 transition-colors self-end sm:self-center"
                  >
                    <X className="h-3 w-3 dark:text-zinc-400 text-slate-600" />
                  </button>
                </div>
              )}
            </div>

            {/* Subject */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
              <label className="text-sm font-medium dark:text-zinc-200 text-slate-900 sm:w-12 flex-shrink-0">
                Subject:
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Email subject"
                className="flex-1 text-sm dark:bg-zinc-800/30 dark:text-zinc-200 bg-slate-50/60 text-slate-900 border dark:border-zinc-700/50 border-slate-300/60 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all placeholder-slate-500 dark:placeholder-zinc-500"
              />
            </div>

            {/* Content */}
            <div className="space-y-2">
              <label className="text-sm font-medium dark:text-zinc-200 text-slate-900">
                Message:
              </label>
              <textarea
                ref={textareaRef}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Type your message..."
                className="w-full min-h-[250px] max-h-[400px] resize-none dark:bg-zinc-800/30 dark:text-zinc-200 bg-slate-50/60 text-slate-900 border dark:border-zinc-700/50 border-slate-300/60 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all placeholder-slate-500 dark:placeholder-zinc-500"
              />
            </div>

            {/* Attachments */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium dark:text-zinc-200 text-slate-900">
                  Attachments:
                </label>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                >
                  <Paperclip className="h-4 w-4" />
                  Add files
                </button>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                multiple
                onChange={handleFileSelect}
                className="hidden"
              />

              {attachments.length > 0 && (
                <div className="space-y-2">
                  {attachments.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 dark:bg-zinc-800/30 bg-slate-50/60 rounded-lg border dark:border-zinc-700/50 border-slate-300/60"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 dark:text-zinc-400 text-slate-600" />
                        <div>
                          <p className="text-sm font-medium dark:text-zinc-200 text-slate-900">
                            {file.name}
                          </p>
                          <p className="text-xs dark:text-zinc-500 text-slate-500">
                            {formatFileSize(file.size)}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeAttachment(index)}
                        className="p-1 rounded-lg dark:hover:bg-zinc-800/60 hover:bg-slate-100 transition-colors"
                      >
                        <X className="h-4 w-4 dark:text-zinc-400 text-slate-600" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6 border-t dark:border-zinc-800/50 border-slate-200/60 dark:bg-zinc-900/50 bg-slate-50/50 gap-3 sm:gap-0 flex-shrink-0">
            <div className="text-xs dark:text-zinc-500 text-slate-500 hidden sm:block">
              Press Ctrl+Enter to send
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="flex-1 sm:flex-none px-4 py-2 dark:text-zinc-400 dark:hover:text-zinc-200 text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleSend}
                disabled={
                  !to.trim() || !subject.trim() || !content.trim() || isSending
                }
                className="flex-1 sm:flex-none px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 disabled:from-blue-400 disabled:to-blue-400 text-white rounded-lg transition-all duration-200 flex items-center justify-center gap-2 text-sm font-medium shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Email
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
