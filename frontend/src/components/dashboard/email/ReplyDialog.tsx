import { useState, useRef, useEffect } from 'react';
import { X, Send, Paperclip, Bold, Italic, Link, List, Smile, Sparkles, MessageSquare } from 'lucide-react';
import { useReplyGeneration, useAIChat } from '@/hooks/use-ai';
import { cn } from '@/lib/utils';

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
  onSend 
}: ReplyDialogProps) {
  const [replyContent, setReplyContent] = useState('');
  const [activeTab, setActiveTab] = useState<'compose' | 'ai-suggest' | 'ai-chat'>('compose');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  const {
    generateReplies,
    suggestions,
    isGenerating,
    error: replyError
  } = useReplyGeneration(emailId);

  const {
    sendMessage,
    chatHistory,
    isProcessing: isChatProcessing
  } = useAIChat();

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

  const handleSend = () => {
    if (replyContent.trim()) {
      onSend(replyContent.trim());
      setReplyContent('');
      onClose();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleSend();
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setReplyContent(suggestion);
    setActiveTab('compose');
  };

  const handleAIChat = (query: string) => {
    sendMessage(query);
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
          onClick={e => e.stopPropagation()}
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

          {/* Tab Navigation */}
          <div className="flex border-b dark:border-zinc-800/50 border-slate-200/60">
            <button
              onClick={() => setActiveTab('compose')}
              className={cn(
                'flex-1 px-6 py-3 text-sm font-medium transition-colors',
                activeTab === 'compose'
                  ? 'dark:text-zinc-100 text-slate-900 border-b-2 border-blue-500 dark:bg-zinc-800/30 bg-slate-50'
                  : 'dark:text-zinc-400 dark:hover:text-zinc-200 text-slate-600 hover:text-slate-900 dark:hover:bg-zinc-800/20 hover:bg-slate-50'
              )}
            >
              Compose
            </button>
            <button
              onClick={() => {
                setActiveTab('ai-suggest');
                if (suggestions.length === 0) {
                  generateReplies(emailId);
                }
              }}
              className={cn(
                'flex-1 px-6 py-3 text-sm font-medium transition-colors flex items-center justify-center gap-2',
                activeTab === 'ai-suggest'
                  ? 'dark:text-zinc-100 text-slate-900 border-b-2 border-blue-500 dark:bg-zinc-800/30 bg-slate-50'
                  : 'dark:text-zinc-400 dark:hover:text-zinc-200 text-slate-600 hover:text-slate-900 dark:hover:bg-zinc-800/20 hover:bg-slate-50'
              )}
            >
              <Sparkles className="h-4 w-4" />
              AI Suggestions
            </button>
            <button
              onClick={() => setActiveTab('ai-chat')}
              className={cn(
                'flex-1 px-6 py-3 text-sm font-medium transition-colors flex items-center justify-center gap-2',
                activeTab === 'ai-chat'
                  ? 'dark:text-zinc-100 text-slate-900 border-b-2 border-blue-500 dark:bg-zinc-800/30 bg-slate-50'
                  : 'dark:text-zinc-400 dark:hover:text-zinc-200 text-slate-600 hover:text-slate-900 dark:hover:bg-zinc-800/20 hover:bg-slate-50'
              )}
            >
              <MessageSquare className="h-4 w-4" />
              AI Assistant
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {activeTab === 'compose' && (
              <div className="space-y-4">
                {/* Formatting Toolbar */}
                <div className="flex items-center gap-1 p-2 dark:bg-zinc-800/30 bg-slate-50/60 rounded-lg border dark:border-zinc-700/30 border-slate-200/60">
                  <button className="p-2 rounded dark:hover:bg-zinc-700/50 hover:bg-slate-200/60 transition-colors">
                    <Bold className="h-4 w-4 dark:text-zinc-400 text-slate-600" />
                  </button>
                  <button className="p-2 rounded dark:hover:bg-zinc-700/50 hover:bg-slate-200/60 transition-colors">
                    <Italic className="h-4 w-4 dark:text-zinc-400 text-slate-600" />
                  </button>
                  <button className="p-2 rounded dark:hover:bg-zinc-700/50 hover:bg-slate-200/60 transition-colors">
                    <Link className="h-4 w-4 dark:text-zinc-400 text-slate-600" />
                  </button>
                  <button className="p-2 rounded dark:hover:bg-zinc-700/50 hover:bg-slate-200/60 transition-colors">
                    <List className="h-4 w-4 dark:text-zinc-400 text-slate-600" />
                  </button>
                  <div className="w-px h-6 dark:bg-zinc-700/50 bg-slate-300/60 mx-2" />
                  <button className="p-2 rounded dark:hover:bg-zinc-700/50 hover:bg-slate-200/60 transition-colors">
                    <Paperclip className="h-4 w-4 dark:text-zinc-400 text-slate-600" />
                  </button>
                  <button className="p-2 rounded dark:hover:bg-zinc-700/50 hover:bg-slate-200/60 transition-colors">
                    <Smile className="h-4 w-4 dark:text-zinc-400 text-slate-600" />
                  </button>
                </div>

                {/* Text Area */}
                <textarea
                  ref={textareaRef}
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Type your reply..."
                  className="w-full min-h-[200px] max-h-[300px] resize-none dark:bg-zinc-800/30 dark:text-zinc-200 bg-slate-50/60 text-slate-900 border dark:border-zinc-700/50 border-slate-300/60 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all placeholder-slate-500 dark:placeholder-zinc-500"
                />
              </div>
            )}

            {activeTab === 'ai-suggest' && (
              <div className="space-y-4">
                {isGenerating ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="flex items-center gap-3 dark:text-zinc-400 text-slate-600">
                      <Sparkles className="h-5 w-5 animate-pulse" />
                      <span>Generating AI suggestions...</span>
                    </div>
                  </div>
                ) : suggestions.length > 0 ? (
                  <div className="space-y-3">
                    <h3 className="font-medium dark:text-zinc-200 text-slate-800 mb-4">
                      Choose a suggestion to start with:
                    </h3>
                    {suggestions.map((suggestion, index) => (
                      <div
                        key={index}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="p-4 border dark:border-zinc-700/50 border-slate-300/60 rounded-lg cursor-pointer dark:hover:bg-zinc-800/30 hover:bg-slate-50 transition-all duration-200 group"
                      >
                        <p className="text-sm dark:text-zinc-300 text-slate-700 leading-relaxed">
                          {suggestion}
                        </p>
                        <div className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <span className="text-xs text-blue-500 font-medium">
                            Click to use this suggestion
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : replyError ? (
                  <div className="text-center py-12">
                    <p className="text-sm dark:text-red-400 text-red-600 mb-4">
                      Failed to generate suggestions
                    </p>
                    <button
                      onClick={() => generateReplies(emailId)}
                      className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors text-sm"
                    >
                      Try Again
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Sparkles className="h-12 w-12 mx-auto mb-4 dark:text-zinc-600 text-slate-400" />
                    <p className="text-sm dark:text-zinc-400 text-slate-600">
                      Click to generate AI-powered reply suggestions
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'ai-chat' && (
              <div className="space-y-4">
                <div className="max-h-64 overflow-y-auto space-y-3">
                  {chatHistory.map((chat, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-end">
                        <div className="bg-blue-500 text-white px-3 py-2 rounded-lg text-sm max-w-xs">
                          {chat.query}
                        </div>
                      </div>
                      <div className="flex justify-start">
                        <div className="dark:bg-zinc-800/50 bg-slate-100 px-3 py-2 rounded-lg text-sm max-w-xs dark:text-zinc-200 text-slate-800">
                          {chat.response.response}
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {isChatProcessing && (
                    <div className="flex justify-start">
                      <div className="dark:bg-zinc-800/50 bg-slate-100 px-3 py-2 rounded-lg text-sm">
                        <div className="flex items-center gap-2 dark:text-zinc-400 text-slate-600">
                          <div className="w-2 h-2 bg-current rounded-full animate-bounce" />
                          <div className="w-2 h-2 bg-current rounded-full animate-bounce delay-100" />
                          <div className="w-2 h-2 bg-current rounded-full animate-bounce delay-200" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Ask AI about this email..."
                    className="flex-grow dark:bg-zinc-800/50 dark:text-zinc-200 bg-slate-100 text-slate-900 border dark:border-zinc-700/50 border-slate-300/60 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-sm"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        const target = e.target as HTMLInputElement;
                        if (target.value.trim()) {
                          handleAIChat(target.value.trim());
                          target.value = '';
                        }
                      }
                    }}
                  />
                </div>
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
                disabled={!replyContent.trim()}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 disabled:from-blue-400 disabled:to-blue-400 text-white rounded-lg transition-all duration-200 flex items-center gap-2 text-sm font-medium shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="h-4 w-4" />
                Send Reply
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
