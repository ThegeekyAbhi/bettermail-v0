import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Loader2, Minimize2 } from 'lucide-react';
import { useAIChat } from '@/hooks/use-ai';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import { cn } from '@/lib/utils';

interface FloatingAIChatProps {
    className?: string;
}

export function FloatingAIChat({ className }: FloatingAIChatProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const chatRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const {
        sendMessage,
        chatHistory,
        isProcessing,
        error,
        clearHistory
    } = useAIChat();

    // Close chat when clicking outside
    useOnClickOutside([chatRef], () => {
        if (isOpen && !isMinimized) {
            setIsOpen(false);
        }
    });

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [chatHistory]);

    // Focus input when chat opens
    useEffect(() => {
        if (isOpen && !isMinimized && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen, isMinimized]);

    const handleSendMessage = () => {
        if (inputValue.trim() && !isProcessing) {
            sendMessage(inputValue.trim());
            setInputValue('');
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    const toggleChat = () => {
        setIsOpen(!isOpen);
        setIsMinimized(false);
    };

    const minimizeChat = () => {
        setIsMinimized(true);
    };

    const maximizeChat = () => {
        setIsMinimized(false);
    };

    return (
        <div className={cn('fixed bottom-6 right-6 z-50', className)}>
            {/* Chat Window */}
            {isOpen && (
                <div
                    ref={chatRef}
                    className={cn(
                        'mb-4 w-80 bg-white dark:bg-zinc-900 rounded-lg shadow-2xl border dark:border-zinc-800 border-slate-200 transition-all duration-300',
                        isMinimized ? 'h-12' : 'h-96'
                    )}
                >
                    {/* Header */}
                    <div className="flex items-center justify-between p-3 border-b dark:border-zinc-800 border-slate-200 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-zinc-800 dark:to-zinc-800 rounded-t-lg">
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                                <Sparkles className="h-4 w-4 text-white" />
                            </div>
                            <span className="font-medium text-slate-900 dark:text-zinc-100 text-sm">
                                AI Assistant
                            </span>
                        </div>
                        <div className="flex items-center gap-1">
                            {!isMinimized && (
                                <button
                                    onClick={minimizeChat}
                                    className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-zinc-700 transition-colors"
                                >
                                    <Minimize2 className="h-4 w-4 text-slate-600 dark:text-zinc-400" />
                                </button>
                            )}
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-zinc-700 transition-colors"
                            >
                                <X className="h-4 w-4 text-slate-600 dark:text-zinc-400" />
                            </button>
                        </div>
                    </div>

                    {/* Chat Content */}
                    {!isMinimized && (
                        <>
                            {/* Messages */}
                            <div className="flex-1 overflow-y-auto p-3 space-y-3 h-64">
                                {chatHistory.length === 0 ? (
                                    <div className="text-center py-8">
                                        <Sparkles className="h-8 w-8 text-slate-400 dark:text-zinc-500 mx-auto mb-2" />
                                        <p className="text-sm text-slate-600 dark:text-zinc-400">
                                            Ask me anything about your emails!
                                        </p>
                                        <p className="text-xs text-slate-500 dark:text-zinc-500 mt-1">
                                            I can help with replies, summaries, and more.
                                        </p>
                                    </div>
                                ) : (
                                    <>
                                        {chatHistory.map((chat, index) => (
                                            <div key={index} className="space-y-2">
                                                {/* User message */}
                                                <div className="flex justify-end">
                                                    <div className="max-w-[80%] bg-blue-500 text-white px-3 py-2 rounded-lg text-sm">
                                                        {chat.query}
                                                    </div>
                                                </div>
                                                
                                                {/* AI response */}
                                                <div className="flex justify-start">
                                                    <div className="max-w-[80%] bg-slate-100 dark:bg-zinc-800 text-slate-900 dark:text-zinc-100 px-3 py-2 rounded-lg text-sm">
                                                        {chat.response.response}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                        
                                        {isProcessing && (
                                            <div className="flex justify-start">
                                                <div className="bg-slate-100 dark:bg-zinc-800 px-3 py-2 rounded-lg">
                                                    <div className="flex items-center gap-2 text-slate-600 dark:text-zinc-400">
                                                        <Loader2 className="h-3 w-3 animate-spin" />
                                                        <span className="text-sm">AI is thinking...</span>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </>
                                )}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Input */}
                            <div className="border-t dark:border-zinc-800 border-slate-200 p-3">
                                {error && (
                                    <div className="text-xs text-red-500 mb-2 p-2 bg-red-50 dark:bg-red-900/20 rounded">
                                        Failed to send message. Please try again.
                                    </div>
                                )}
                                
                                <div className="flex items-center gap-2">
                                    <input
                                        ref={inputRef}
                                        type="text"
                                        value={inputValue}
                                        onChange={(e) => setInputValue(e.target.value)}
                                        onKeyPress={handleKeyPress}
                                        placeholder="Ask about your emails..."
                                        disabled={isProcessing}
                                        className="flex-1 text-sm border dark:border-zinc-700 border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-800 dark:text-zinc-100 bg-white text-slate-900 disabled:opacity-50"
                                    />
                                    <button
                                        onClick={handleSendMessage}
                                        disabled={!inputValue.trim() || isProcessing}
                                        className="p-2 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white rounded-lg transition-colors disabled:opacity-50"
                                    >
                                        <Send className="h-4 w-4" />
                                    </button>
                                </div>
                                
                                {chatHistory.length > 0 && (
                                    <button
                                        onClick={clearHistory}
                                        className="text-xs text-slate-500 dark:text-zinc-500 hover:text-slate-700 dark:hover:text-zinc-300 mt-2 transition-colors"
                                    >
                                        Clear conversation
                                    </button>
                                )}
                            </div>
                        </>
                    )}

                    {/* Minimized state - click to maximize */}
                    {isMinimized && (
                        <button
                            onClick={maximizeChat}
                            className="w-full h-full flex items-center justify-between px-3 hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors"
                        >
                            <div className="flex items-center gap-2">
                                <div className="h-6 w-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                                    <Sparkles className="h-3 w-3 text-white" />
                                </div>
                                <span className="text-sm text-slate-700 dark:text-zinc-300">AI Assistant</span>
                            </div>
                            {chatHistory.length > 0 && (
                                <div className="h-2 w-2 bg-blue-500 rounded-full animate-pulse"></div>
                            )}
                        </button>
                    )}
                </div>
            )}

            {/* Floating Button */}
            <button
                onClick={toggleChat}
                className={cn(
                    'h-14 w-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group',
                    isOpen ? 'scale-90' : 'scale-100'
                )}
            >
                <MessageSquare className={cn(
                    'transition-transform duration-300',
                    isOpen ? 'h-5 w-5 rotate-12' : 'h-6 w-6 group-hover:scale-110'
                )} />
                
                {/* Notification dot for new features */}
                <div className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full flex items-center justify-center">
                    <Sparkles className="h-2 w-2 text-white" />
                </div>
            </button>
        </div>
    );
}
