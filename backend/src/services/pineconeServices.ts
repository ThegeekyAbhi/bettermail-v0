import { Pinecone } from '@pinecone-database/pinecone';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { type EmailEvent } from '../events/emailEventBus';

class PineconeService {
    private pinecone: Pinecone;
    private genAI: GoogleGenerativeAI;
    private embeddingModel;
    private indexName = 'auto-suggestion-replies';
    private dimension = 768;

    constructor() {
        if (!process.env.PINECONE_HOST) {
            throw new Error('PINECONE_HOST must be set in the environment.');
        }
        this.pinecone = new Pinecone();
        this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
        this.embeddingModel = this.genAI.getGenerativeModel({ model: "embedding-001" });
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

    public async upsertEmailEmbedding(email: EmailEvent, userId: string) {
        if (!email.body) {
            console.warn(`Email with messageId ${email.messageId} has no body, skipping embedding.`);
            return;
        }
        const embedding = await this.createEmbedding(email.body);
        const index = this.pinecone.index(this.indexName);

        await index.namespace(userId).upsert([
            {
                id: email.messageId,
                values: embedding,
                metadata: {
                    emailId: email.messageId,
                    subject: email.subject,
                    body: email.body
                },
            },
        ]);
        console.log(`Upserted embedding for email ${email.messageId} into namespace: ${userId}`);
    }

    public async querySimilarEmails(queryText: string, userId: string, topK: number = 5): Promise<any[]> {
        const queryEmbedding = await this.createEmbedding(queryText);
        const index = this.pinecone.index(this.indexName);

        const results = await index.namespace(userId).query({
            vector: queryEmbedding,
            topK,
            includeMetadata: true,
            // includeValues: true,
        });

        return results.matches || [];
    }
}

export const pineconeService = new PineconeService();
