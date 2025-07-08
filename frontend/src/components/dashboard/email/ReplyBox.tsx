import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, MessageSquare, X, Loader2, Copy, Check } from 'lucide-react';
import { useReplyGeneration, useAIChat } from '@/hooks/use-ai';
import { cn } from '@/lib/utils';

interface ReplyBoxProps {
    emailId: string;
    onSend: (content: string) => void;
    onClose?: () => void;
    recipientEmail?: string;
    subject?: string;
    className?: string;
}

export function ReplyBox({ 
    emailId, 
    onSend, 
    onClose, 
    recipientEmail, 
    subject,
    className 
}: ReplyBoxProps) {
    const [replyContent, setReplyContent] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [showAIChat, setShowAIChat] = useState(false);
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
    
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
        currentResponse,
        isProcessing: isChatProcessing
    } = useAIChat();

    // Auto-resize textarea
    useEffect(() => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = 'auto';
            textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
        }
    }, [replyContent]);

    const handleSend = () => {
        if (replyContent.trim()) {
            onSend(replyContent.trim());
            setReplyContent('');
            setShowSuggestions(false);
            setShowAIChat(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            handleSend();
        }
    };

    const handleGenerateSuggestions = () => {
        setShowSuggestions(true);
        generateReplies(emailId);
    };

    const handleSuggestionClick = (suggestion: string) => {
        setReplyContent(suggestion);
        setShowSuggestions(false);
    };

    const handleCopySuggestion = async (suggestion: string, index: number) => {
        try {
            await navigator.clipboard.writeText(suggestion);
            setCopiedIndex(index);
            setTimeout(() => setCopiedIndex(null), 2000);
        } catch (error) {
            console.error('Failed to copy suggestion:', error);
        }
    };

    const handleAIChat = (query: string) => {
        sendMessage(query);
    };

    return (
        <div className={cn('border rounded-lg bg-white dark:bg-zinc-900 shadow-sm', className)}>
            {/* Header */}
            <div className="p-3 border-b dark:border-zinc-800 border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 dark:text-zinc-400 text-slate-600" />
                    <span className="text-sm font-medium dark:text-zinc-200 text-slate-900">
                        Reply to {recipientEmail}
                    </span>
                </div>
                {onClose && (
                    <button
                        onClick={onClose}
                        className="p-1 rounded-lg dark:hover:bg-zinc-800 hover:bg-slate-100 transition-colors"
                    >
                        <X className="h-4 w-4 dark:text-zinc-400 text-slate-600" />
                    </button>
                )}
            </div>

            {/* Subject */}
            {subject && (
                <div className="p-3 border-b dark:border-zinc-800 border-slate-200">
                    <input
                        type="text"
                        value={`Re: ${subject}`}
                        className="w-full text-sm dark:bg-zinc-800 dark:text-zinc-200 bg-slate-50 text-slate-900 border dark:border-zinc-700 border-slate-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        readOnly
                    />
                </div>
            )}

            {/* Main Content Area */}
            <div className="p-3">
                {/* Textarea */}
                <textarea
                    ref={textareaRef}
                    value={replyContent}
                    onChange={(e) => setReplyContent(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="Type your reply..."
                    className="w-full min-h-[100px] max-h-[200px] resize-none dark:bg-transparent dark:text-zinc-200 bg-transparent text-slate-900 border-0 focus:outline-none placeholder-slate-500 dark:placeholder-zinc-500"
                />

                {/* AI Suggestions Panel */}
                {showSuggestions && (
                    <div className="mt-3 p-3 border dark:border-zinc-700 border-slate-300 rounded-lg dark:bg-zinc-800/50 bg-slate-50">
                        <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="h-4 w-4 text-blue-500" />
                            <span className="text-sm font-medium dark:text-zinc-200 text-slate-900">
                                AI Suggestions
                            </span>
                        </div>
                        
                        {isGenerating ? (
                            <div className="flex items-center gap-2 py-2">
                                <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
                                <span className="text-sm dark:text-zinc-400 text-slate-600">
                                    Generating suggestions...
                                </span>
                            </div>
                        ) : suggestions.length > 0 ? (
                            <div className="space-y-2">
                                {suggestions.map((suggestion, index) => (
                                    <div
                                        key={index}
                                        className="group p-2 border dark:border-zinc-600 border-slate-200 rounded cursor-pointer dark:hover:bg-zinc-700/50 hover:bg-white transition-colors"
                                    >
                                        <div className="flex items-start justify-between">
                                            <p 
                                                className="text-sm dark:text-zinc-300 text-slate-700 flex-grow"
                                                onClick={() => handleSuggestionClick(suggestion)}
                                            >
                                                {suggestion}
                                            </p>
                                            <button
                                                onClick={() => handleCopySuggestion(suggestion, index)}
                                                className="ml-2 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                {copiedIndex === index ? (
                                                    <Check className="h-3 w-3 text-green-500" />
                                                ) : (
                                                    <Copy className="h-3 w-3 dark:text-zinc-400 text-slate-500" />
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : replyError ? (
                            <div className="text-sm text-red-500 py-2">
                                Failed to generate suggestions
                            </div>
                        ) : null}
                    </div>
                )}

                {/* AI Chat Panel */}
                {showAIChat && (
                    <div className="mt-3 p-3 border dark:border-zinc-700 border-slate-300 rounded-lg dark:bg-zinc-800/50 bg-slate-50">
                        <div className="flex items-center gap-2 mb-2">
                            <MessageSquare className="h-4 w-4 text-purple-500" />
                            <span className="text-sm font-medium dark:text-zinc-200 text-slate-900">
                                AI Assistant
                            </span>
                        </div>
                        
                        <div className="space-y-2 max-h-40 overflow-y-auto">
                            {chatHistory.map((chat, index) => (
                                <div key={index} className="space-y-1">
                                    <div className="text-xs dark:text-zinc-400 text-slate-600">
                                        You: {chat.query}
                                    </div>
                                    <div className="text-sm dark:text-zinc-300 text-slate-700 pl-2 border-l-2 border-blue-500">
                                        {chat.response.response}
                                    </div>
                                </div>
                            ))}
                            
                            {isChatProcessing && (
                                <div className="flex items-center gap-2 py-2">
                                    <Loader2 className="h-4 w-4 animate-spin text-purple-500" />
                                    <span className="text-sm dark:text-zinc-400 text-slate-600">
                                        Thinking...
                                    </span>
                                </div>
                            )}
                        </div>
                        
                        <div className="mt-2 flex gap-2">
                            <input
                                type="text"
                                placeholder="Ask AI about this email..."
                                className="flex-grow text-xs dark:bg-zinc-700 dark:text-zinc-200 bg-white text-slate-900 border dark:border-zinc-600 border-slate-300 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-purple-500"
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
            <div className="p-3 border-t dark:border-zinc-800 border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <button
                        onClick={handleGenerateSuggestions}
                        disabled={isGenerating}
                        className="flex items-center gap-1 px-2 py-1 text-xs rounded-lg dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:text-zinc-300 bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors disabled:opacity-50"
                    >
                        <Sparkles className="h-3 w-3" />
                        AI Suggest
                    </button>
                    
                    <button
                        onClick={() => setShowAIChat(!showAIChat)}
                        className="flex items-center gap-1 px-2 py-1 text-xs rounded-lg dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:text-zinc-300 bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                    >
                        <MessageSquare className="h-3 w-3" />
                        AI Chat
                    </button>
                </div>

                <div className="flex items-center gap-2">
                    <span className="text-xs dark:text-zinc-500 text-slate-500">
                        Ctrl+Enter to send
                    </span>
                    <button
                        onClick={handleSend}
                        disabled={!replyContent.trim()}
                        className="flex items-center gap-1 px-3 py-1.5 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white text-sm rounded-lg transition-colors disabled:opacity-50"
                    >
                        <Send className="h-3 w-3" />
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
}
