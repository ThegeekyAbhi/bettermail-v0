import { Pinecone } from '@pinecone-database/pinecone';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { emailEventBus, EMAIL_EVENTS, type EmailEvent, type IndexedEmailEvent, type EmbeddedEmailEvent } from '../events/emailEventBus';
import { geminiService } from './geminiService';


class PineconeService {
    private pinecone: Pinecone;
    private genAI: GoogleGenerativeAI;
    private embeddingModel;
    private indexName = 'auto-suggestion-replies';
    private dimension = 768;

    constructor() {
        const pineconeApiKey = process.env.PINE_CONE_API;
        if (!pineconeApiKey) {
            throw new Error('PINE_CONE_API must be set in the environment.');
        }
        this.pinecone = new Pinecone({ apiKey: pineconeApiKey });
        this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
        this.embeddingModel = this.genAI.getGenerativeModel({ model: "embedding-001" });
        this.setupEventListeners();
    }

    private setupEventListeners() {
        emailEventBus.on(EMAIL_EVENTS.EMAIL_INDEXED, this.handleEmailIndexed.bind(this));
    }

    public async initialize() {
        try {
            console.log('Initializing Pinecone service...');
            const existingIndexes = await this.pinecone.listIndexes();
            const indexExists = existingIndexes.indexes?.some(index => index.name === this.indexName);

            if (!indexExists) {
                console.log(`Index "${this.indexName}" does not exist. Creating...`);
                await this.pinecone.createIndex({
                    name: this.indexName,
                    dimension: this.dimension,
                    metric: 'cosine',
                    spec: {
                        serverless: {
                            cloud: 'aws',
                            region: 'us-east-1'
                        }
                    }
                });
                console.log(`Index "${this.indexName}" created successfully.`);
            } else {
                console.log(`Index "${this.indexName}" already exists.`);
            }

            console.log('Pinecone service initialized.');
        } catch (error) {
            console.error('Error initializing Pinecone service:', error);
            throw error;
        }
    }

    private async createEmbedding(text: string): Promise<number[]> {
        const result = await this.embeddingModel.embedContent(text);
        return result.embedding.values;
    }

    private formatFromAddress(from: Array<{ name?: string; address: string }> | undefined): string {
        if (!from || from.length === 0) {
            return 'Unknown Sender';
        }
        const sender = from[0];
        return sender?.name ? `${sender?.name} <${sender?.address}>` : sender?.address || '';
    }

    private async handleEmailIndexed({ email }: IndexedEmailEvent): Promise<void> {
        if (!email.userId) {
            console.error(`Cannot process email for Pinecone without a userId. MessageId: ${email.messageId}`);
            emailEventBus.emitEmailError(new Error('Missing userId for Pinecone processing'), email, 'embedding');
            return;
        }
        try {
            console.log(`🌲 Generating embedding for email: "${email.subject}" for user: ${email.userId}`);
            const pineconeId = await this.upsertEmailEmbedding(email);

            if (pineconeId) {
                console.log(`✅ Embedded email with Pinecone ID: ${pineconeId}`);
                emailEventBus.emit(EMAIL_EVENTS.EMAIL_EMBEDDED, { email, pineconeId });
            }
        } catch (error) {
            console.error(`Error handling indexed email for embedding:`, error);
            emailEventBus.emitEmailError(error as Error, email, 'embedding');
        }
    }


    public async upsertEmailEmbedding(email: EmailEvent): Promise<string | null> {
        if (!email.body) {
            console.warn(`Email with messageId ${email.messageId} has no body, skipping embedding.`);
            return null;
        }
        if (!email.userId) {
            console.error(`Cannot upsert email to Pinecone without userId. MessageId: ${email.messageId}`);
            return null;
        }

        const embeddingText = `Subject: ${email.subject || ''}\nFrom: ${this.formatFromAddress(email.from)}\nBody: ${email.body}`;
        const embedding = await this.createEmbedding(embeddingText);
        const index = this.pinecone.index(this.indexName);
        const userNamespace = String(email.userId);
        const pineconeId = email.messageId;

        await index.namespace(userNamespace).upsert([
            {
                id: pineconeId,
                values: embedding,
                metadata: {
                    sender: this.formatFromAddress(email.from),
                    subject: email.subject || '[No Subject]',
                    bodySnippet: (email.body || '').substring(0, 2000),
                    emailDate: email.date ? email.date.toISOString() : new Date().toISOString(),
                    messageId: email.messageId,
                    userId: email.userId,
                },
            },
        ]);

        console.log(`Upserted embedding for email ${pineconeId} into namespace: ${userNamespace}`);
        return pineconeId;
    }

    public async querySimilarEmails(queryText: string, userId: number, topK: number = 5): Promise<any[]> {
        const queryEmbedding = await this.createEmbedding(queryText);
        const index = this.pinecone.index(this.indexName);
        const userNamespace = String(userId);

        const results = await index.namespace(userNamespace).query({
            vector: queryEmbedding,
            topK,
            includeMetadata: true,
        });

        return results.matches || [];
    }

    public async getAutoGeneratedReplies(query: string, userId: number, topK: number = 3): Promise<string[]> {
        const similarEmails = await this.searchSimilarEmails(query, userId, topK);

        if (!similarEmails || similarEmails.length === 0) {
            console.log('No similar emails found to generate context for suggestions.');
            
        }

        const contextForGemini = similarEmails
            .map(match => {
                // Safely handle cases where metadata or its properties might be undefined.
                if (!match.metadata) {
                    return null;
                }
                const metadata = match.metadata as { sender?: string, subject?: string, bodySnippet?: string };
                const sender = metadata.sender || 'Unknown Sender';
                const subject = metadata.subject || '[No Subject]';
                const bodySnippet = metadata.bodySnippet || '[No Body]';
                return `--- Email ---\nFrom: ${sender}\nSubject: ${subject}\nBody: ${bodySnippet}`;
            })
            .filter(Boolean) // Filter out any null entries from the map.
            .join('\n\n');

        if (!contextForGemini) {
            console.log('No valid metadata found in similar emails to generate context for suggestions.');
            return [];
        }

        const fullContext = `Query: ${query}\n\nSimilar previous emails:\n${contextForGemini}`;

        console.log('\n✅ Context to be sent to Gemini for suggestions:', fullContext);

        const replies = await geminiService.generateReplies(fullContext);
        return replies;
    }

    public async searchSimilarEmails(query: string, userId: string, topK: number = 5): Promise<any[]> {
        const queryEmbedding = await this.createEmbedding(query);
        const index = this.pinecone.index(this.indexName);
        const userNamespace = userId;

        const results = await index.namespace(userNamespace).query({
            vector: queryEmbedding,
            topK,
            includeMetadata: true,
        });

        return (results.matches || []).map(match => {
            const metadata = match.metadata as any;
            return {
                fromAddress: [metadata.sender || 'Unknown'],
                subject: metadata.subject || '[No Subject]',
                bodyPlain: metadata.bodySnippet || '[No Body]',
                bodyHtml: metadata.bodySnippet || '[No Body]',
                emailDate: metadata.emailDate || new Date().toISOString(),
                messageId: metadata.messageId,
                score: match.score
            };
        });
    }

    public async getChatResponse(query: string, userId: number, topK: number = 5): Promise<string> {
        const similarEmails = await this.searchSimilarEmails(query, String(userId), topK);

        let context = '';
        if (similarEmails && similarEmails.length > 0) {
            context = 'Relevant emails from your account:\n\n';
            similarEmails.forEach((match, index) => {
                if (match.metadata) {
                    const metadata = match.metadata as { sender?: string, subject?: string, bodySnippet?: string, emailDate?: string };
                    context += `${index + 1}. From: ${metadata.sender || 'Unknown'}\n`;
                    context += `   Subject: ${metadata.subject || '[No Subject]'}\n`;
                    context += `   Date: ${metadata.emailDate ? new Date(metadata.emailDate).toLocaleDateString() : 'Unknown'}\n`;
                    context += `   Content: ${(metadata.bodySnippet || '').substring(0, 200)}...\n\n`;
                }
            });
        } else {
            context = 'No relevant emails found in your account for this query.\n\n';
        }

        const fullContext = `
          Instructions:
            - You are an intelligent email assistant
            - Help the user with their email-related queries
            - Use the provided email context to give relevant and helpful responses
            - Keep responses concise but helpful
            User Query: ${query}
            
            Email Account Context:
            ${context}
            
          
        `;

        const chatResponse = await geminiService.generateChatResponse(fullContext);
        return chatResponse;
    }
}

export const pineconeService = new PineconeService();
