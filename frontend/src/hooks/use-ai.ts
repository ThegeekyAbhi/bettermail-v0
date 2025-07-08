import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { aiService, type ChatResponse } from '@/services/ai.service';

// Hook for generating reply suggestions
export function useReplyGeneration(emailId?: string) {
    const [context, setContext] = useState<string>('');

    const mutation = useMutation({
        mutationFn: ({ emailId, context }: { emailId: string; context?: string }) =>
            aiService.generateReplies(emailId, context),
        onError: (error) => {
            console.error('Error generating replies:', error);
        }
    });

    const generateReplies = (id: string, ctx?: string) => {
        const targetEmailId = id || emailId;
        const targetContext = ctx || context;
        
        if (!targetEmailId) {
            throw new Error('Email ID is required to generate replies');
        }
        
        return mutation.mutate({ emailId: targetEmailId, context: targetContext });
    };

    return {
        generateReplies,
        suggestions: mutation.data || [],
        isGenerating: mutation.isPending,
        error: mutation.error,
        isError: mutation.isError,
        setContext,
        context
    };
}

// Hook for AI chat functionality
export function useAIChat() {
    const [chatHistory, setChatHistory] = useState<Array<{ query: string; response: ChatResponse }>>([]);

    const mutation = useMutation({
        mutationFn: ({ query, accountId, contextType }: { 
            query: string; 
            accountId?: string; 
            contextType?: string 
        }) => aiService.chatWithAI(query, accountId, contextType),
        onSuccess: (response, variables) => {
            setChatHistory(prev => [...prev, { query: variables.query, response }]);
        },
        onError: (error) => {
            console.error('Error in AI chat:', error);
        }
    });

    const sendMessage = (query: string, accountId?: string, contextType: string = 'general') => {
        return mutation.mutate({ query, accountId, contextType });
    };

    const clearHistory = () => {
        setChatHistory([]);
    };

    return {
        sendMessage,
        chatHistory,
        currentResponse: mutation.data,
        isProcessing: mutation.isPending,
        error: mutation.error,
        isError: mutation.isError,
        clearHistory
    };
}

// Hook for email template suggestions
export function useEmailTemplates() {
    const mutation = useMutation({
        mutationFn: ({ purpose, recipient, context }: { 
            purpose: string; 
            recipient?: string; 
            context?: string 
        }) => aiService.suggestTemplates(purpose, recipient, context),
        onError: (error) => {
            console.error('Error generating templates:', error);
        }
    });

    const generateTemplates = (purpose: string, recipient?: string, context?: string) => {
        return mutation.mutate({ purpose, recipient, context });
    };

    return {
        generateTemplates,
        templates: mutation.data || [],
        isGenerating: mutation.isPending,
        error: mutation.error,
        isError: mutation.isError
    };
}
