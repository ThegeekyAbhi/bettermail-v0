import apiClient from './api';

export interface ReplySuggestion {
    text: string;
    confidence?: number;
}

export interface ChatResponse {
    response: string;
    contextType: string;
    accountId: string;
    hasContext: boolean;
}

export interface EmailTemplate {
    subject?: string;
    body: string;
    purpose: string;
}

class AIService {
    // Generate auto-suggested replies for an email
    async generateReplies(emailId: string, context?: string): Promise<string[]> {
        try {
            const response = await apiClient.post('/ai/generate-replies', {
                emailId,
                context
            });
            
            return response.data.suggestions || [];
        } catch (error) {
            console.error('Error generating reply suggestions:', error);
            throw new Error('Failed to generate reply suggestions');
        }
    }

    // Chat with AI about email context
    async chatWithAI(query: string, accountId?: string, contextType: string = 'general'): Promise<ChatResponse> {
        try {
            const response = await apiClient.post('/ai/chat', {
                query,
                accountId,
                contextType
            });
            
            return response.data;
        } catch (error) {
            console.error('Error in AI chat:', error);
            throw new Error('Failed to process chat request');
        }
    }

    // Get suggested email templates
    async suggestTemplates(purpose: string, recipient?: string, context?: string): Promise<EmailTemplate[]> {
        try {
            const response = await apiClient.post('/ai/suggest-templates', {
                purpose,
                recipient,
                context
            });
            
            return response.data.templates?.map((template: string, index: number) => ({
                body: template,
                purpose: purpose,
                subject: `Re: ${purpose}` // You could enhance this with AI-generated subjects
            })) || [];
        } catch (error) {
            console.error('Error getting email templates:', error);
            throw new Error('Failed to generate email templates');
        }
    }
}

export const aiService = new AIService();
