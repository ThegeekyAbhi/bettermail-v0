import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
import { emailEventBus, EMAIL_EVENTS, type EmailEvent } from '../events/emailEventBus';

dotenv.config();

const CATEGORIES = [
    'Important',
    'Interested',
    'Meeting Booked',
    'Marketing',
    'Spam',
    'General',
    'Personal',


] as const;

type Category = typeof CATEGORIES[number];

interface ClassificationResponse {
    category: Category;
}

class GeminiService {
    private genAI: GoogleGenerativeAI;

    constructor() {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            throw new Error('GEMINI_API_KEY is not defined in the environment variables.');
        }
        this.genAI = new GoogleGenerativeAI(apiKey);
        this.setupEventListeners();
    }

    private setupEventListeners() {
        emailEventBus.on(EMAIL_EVENTS.EMAIL_INDEXED, this.handleNewEmail.bind(this));
    }

    async classifyEmail(email: EmailEvent): Promise<Category> {
        try {
            const model = this.genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

            const prompt = `
                Analyze the following email and classify it into one of the following categories:
                ${CATEGORIES.join(', ')}.

                Email Subject: ${email.subject}
                Email Body: ${this.extractPlainText(email.body || '')}
            
                Respond with only a JSON object in the format: {"category": "<category>"}
            `;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = await response.text();

            const jsonString = text.replace(/```json|```/g, '').trim();
            const parsed: ClassificationResponse = JSON.parse(jsonString);

            if (CATEGORIES.includes(parsed.category)) {
                return parsed.category;
            }

            console.warn(`⚠️ Model returned an invalid category: ${parsed.category}. Defaulting to General.`);
            return 'General';

        } catch (error) {
            console.error('❌ Error classifying email with Gemini:', error);
            return 'General';
        }
    }

    async generateReplies(context: string): Promise<string[]> {
        try {
            const model = this.genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

            const prompt = `
                Based on the following email and context, generate 3-4 concise and relevant reply suggestions.
                The context may include previous similar emails or replies.

                Context:
                ${context}

                strictly Respond with only a JSON object in the format: {"replies": ["<reply 1>", "<reply 2>"]}
            `;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = await response.text();

            const jsonString = text.replace(/```json|```/g, '').trim();
            const parsed: { replies: string[] } = JSON.parse(jsonString);

            if (Array.isArray(parsed.replies)) {
                return parsed.replies;
            }

            console.warn('⚠️ Model did not return a valid array of replies.');
            return [];

        } catch (error) {
            console.error('❌ Error generating replies with Gemini:', error);
            return []; // Return an empty array on error
        }
    }

    private async handleNewEmail(email: EmailEvent): Promise<void> {
        console.log(`🤖 Classifying email: "${email.subject}"`);
        const category = await this.classifyEmail(email);
        console.log(`✅ Email classified as: ${category}`);

        emailEventBus.emit(EMAIL_EVENTS.EMAIL_CATEGORIZED, { email, category });
    }

    private extractPlainText(html: string): string {
        return html
            .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
            .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
            .replace(/<[^>]*>/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }
}

export const geminiService = new GeminiService();
