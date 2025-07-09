import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
import { emailEventBus, EMAIL_EVENTS, type EmailEvent } from '../events/emailEventBus';
import { elasticsearchService } from './elasticsearchService';

dotenv.config();

const CATEGORIES = [
    'Important',    // Actionable, requires a response
    'Interested',   // Potential opportunity, follow-up needed
    'Meeting Booked', // Confirmation of a scheduled meeting
    'Marketing',      // Newsletters, promotional content
    'Spam',           // Unsolicited junk mail
    'General',        // Informational, no action needed
    'Personal',       // Non-work related
] as const;

const PRIORITIES = ['High', 'Medium', 'Low'] as const;

type Category = typeof CATEGORIES[number];
type Priority = typeof PRIORITIES[number];

interface ClassificationResponse {
    category: Category;
    priority: Priority;
    tags: string[];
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
        emailEventBus.on(EMAIL_EVENTS.NEW_EMAIL, this.handleNewEmail.bind(this));
    }

    async classifyEmail(email: EmailEvent): Promise<ClassificationResponse> {
        try {
            const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

            const prompt = `
                Analyze the following email and classify it.

                Categories: ${CATEGORIES.join(', ')}
                Priorities: ${PRIORITIES.join(', ')}

                Guidelines:
                - Important: Actionable, requires a direct response (e.g., questions, requests).
                - Interested: Potential opportunities, leads, inquiries that need a follow-up.
                - Meeting Booked: Confirmations for scheduled appointments or calls.
                - Marketing: Newsletters, promotions, automated updates.
                - Spam: Unsolicited junk mail.
                - General: Informational content, no specific action required.
                - Personal: Non-work related conversations.

                - Priority: Assign 'High' for urgent tasks, 'Medium' for important but not time-sensitive items, and 'Low' for general/marketing content.
                - Tags: Generate 2-4 relevant keyword tags (e.g., "project-alpha", "invoice", "feedback-request", "job-application").

                Email Subject: ${email.subject}
                Email Body: ${this.extractPlainText(email.body || '')}

                Respond with only a JSON object in the format: {"category": "<category>", "priority": "<priority>", "tags": ["<tag1>"]}
            `;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = await response.text();

            const jsonString = text.replace(/```json|```/g, '').trim();
            const parsed: ClassificationResponse = JSON.parse(jsonString);

            // Validate the response
            if (CATEGORIES.includes(parsed.category) && PRIORITIES.includes(parsed.priority) && Array.isArray(parsed.tags)) {
                return parsed;
            }

            console.warn(`⚠️ Model returned an invalid classification object: ${JSON.stringify(parsed)}. Defaulting.`);
            return { category: 'General', priority: 'Low', tags: [] };

        } catch (error) {
            console.error('❌ Error classifying email with Gemini:', error);
            return { category: 'General', priority: 'Low', tags: [] }; // Default on error
        }
    }

    async generateReplies(context: string): Promise<string[]> {
        try {
            const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

            const prompt = `
            You are an intelligent email assistant.
            - User sent you his query and context.
                Based on the following email and context, generate 3-4 concise (sort by most relevant and concise /recent ) and relevant reply suggestions.
                The context may include previous similar emails or replies from the user.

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

    async summarizeEmail(email: { subject: string; body: string; fromAddress: string[]; toAddress: string[]; emailDate: string }): Promise<string> {
        try {
            const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

            const prompt = `
                Summarize the following email in  concise sentences. Focus on:
                - The main purpose/request
                - Key action items or decisions
                - Important details or deadlines

                Email Details:
                From: ${email.fromAddress.join(', ')}
                To: ${email.toAddress.join(', ')}
                Subject: ${email.subject}
                Date: ${new Date(email.emailDate).toLocaleDateString()}

                Email Content:
                ${this.extractPlainText(email.body || '')}

                Provide a clear, professional summary that captures the essence of the email.
            `;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            const summary = await response.text();

            return summary.trim();

        } catch (error) {
            console.error('❌ Error summarizing email with Gemini:', error);
            return 'Unable to generate summary for this email.';
        }
    }

    async generateChatResponse(context: string): Promise<string> {
        try {
            const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

            const prompt = `
              Instructions:
            - You are an intelligent email assistant.
            - Help the user with their email-related queries based on the provided context.
            - Use the provided email context to give relevant and helpful responses.
            - Keep responses concise, helpful, and conversational.
            - If you use information from the context, cite the email subject or sender.

            Context:
            ${context}
            `;
            const result = await model.generateContent(prompt);
            const response = result.response;
            const chatResponse = response.text();

            return chatResponse.trim();

        } catch (error) {
            console.error('❌ Error generating chat response with Gemini:', error);
            return 'I apologize, but I\'m unable to process your request at the moment. Please try again later.';
        }
    }

    async generateEmailTemplates(context: string): Promise<string[]> {
        try {
            const model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

            const prompt = `
                ${context}

                Generate 2-3 professional email templates based on the provided context.
                Each template should be complete, well-formatted, and ready to use.

                Respond with only a JSON object in the format: {"templates": ["<template 1>", "<template 2>", "<template 3>"]}
            `;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = await response.text();

            const jsonString = text.replace(/```json|```/g, '').trim();
            const parsed: { templates: string[] } = JSON.parse(jsonString);

            if (Array.isArray(parsed.templates)) {
                return parsed.templates;
            }

            console.warn('⚠️ Model did not return a valid array of templates.');
            return [];

        } catch (error) {
            console.error('❌ Error generating email templates with Gemini:', error);
            return [];
        }
    }

    private async handleNewEmail(email: EmailEvent): Promise<void> {
        try {
            const exists = await elasticsearchService.emailExists(email);
            if (exists) {
                console.log(`Email with subject "${email.subject}" already exists. Skipping classification.`);
                return;
            }

            console.log(`⚡️ Classifying email: "${email.subject}"`);
            const classification = await this.classifyEmail(email);
            console.log(`🧠 Classified as: ${classification.category} (${classification.priority})`);

            emailEventBus.emit(EMAIL_EVENTS.EMAIL_CATEGORIZED, {
                email,
                ...classification
            });
        } catch (error) {
            console.error('Error handling new email for classification:', error);
            emailEventBus.emitEmailError(error as Error, email);
        }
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
