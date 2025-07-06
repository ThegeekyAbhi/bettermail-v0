import { Client } from '@elastic/elasticsearch';
import { emailEventBus, EMAIL_EVENTS, type EmailEvent } from '../events/emailEventBus';
import dotenv from 'dotenv';
dotenv.config();
interface ElasticsearchConfig {
    node: string;
    auth?: {
        username: string;
        password: string;
    };
    tls?: {
        rejectUnauthorized: boolean;
    };
}

interface EmailDocument {
    accountEmail: string;
    emailType: 'received' | 'sent' | 'draft';
    subject: string;
    fromAddress: string[];
    fromName: string[];
    toAddress: string[] | null;
    toName: string[] | null;
    messageId: string;
    emailDate: Date;
    body: string;
    bodyPlain: string;
    uid: number;
    flags: string[];
    category: string | null;
    priority: string | null;
    tags: string[];
    isProcessed: boolean;
    receivedAt: Date;
    createdAt: Date;
}

interface SearchOptions {
    from?: number;
    size?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    filters?: Record<string, any>;
}

class ElasticsearchService {
    public client: Client;
    private isInitialized = false;
    private readonly indexName = process.env.ELASTICSEARCH_INDEX!;

    constructor() {
        const config = {
            node: process.env.ELASTICSEARCH_URL!,
            auth: {
                apiKey: process.env.ELASTICSEARCH_API!
            }
        }

        const indexName = process.env.ELASTICSEARCH_INDEX!
        console.log("Index name", indexName);


        try {
            this.client = new Client(config);
            this.setupEventListeners()
        } catch (err: unknown) {
            console.log("Error Occurred while creating client for elastic search !");
            throw err;
        }
    }

    private setupEventListeners() {
        // emailEventBus.on(EMAIL_EVENTS.NEW_EMAIL, this.handleNewEmail.bind(this));
        emailEventBus.on(EMAIL_EVENTS.EMAIL_CATEGORIZED, this.handleEmailCategorized.bind(this));
    }

    async initialize(): Promise<void> {
        //That is what we call singelton approach ! 
        /* Single class responsible for its tasks , and only one instance is create */
        /**Damn , design patterns are good ngl */
        if (this.isInitialized) {
            console.log('⚠️  Elasticsearch Service already initialized');
            return;
        }

        try {
            // Test connection
            console.log('🔍 trying connecting... to Elasticsearch');
            await this.client.ping();

            // Create index if it doesn't exist
            await this.createIndex();

            console.log('🔍 Elasticsearch Service initialized');
            this.isInitialized = true;
        } catch (error) {
            console.error('❌ Failed to initialize Elasticsearch:', error);
            throw error;
        }
    }

    // ===================
    // INDEX MANAGEMENT
    // ===================

    private async createIndex(): Promise<void> {
        try {
            const exists = await this.client.indices.exists({ index: this.indexName });

            if (!exists) {
                await this.client.indices.create({
                    index: this.indexName,
                    mappings: {
                        properties: {
                            accountEmail: { type: 'keyword' },
                            emailType: { type: 'keyword' },
                            subject: {
                                type: 'text',
                                fields: { keyword: { type: 'keyword' } },
                                analyzer: 'standard'
                            },
                            fromAddress: { type: 'keyword' },
                            fromName: {
                                type: 'text',
                                fields: { keyword: { type: 'keyword' } }
                            },
                            toAddress: { type: 'keyword' },
                            toName: {
                                type: 'text',
                                fields: { keyword: { type: 'keyword' } }
                            },
                            messageId: { type: 'keyword' },
                            emailDate: { type: 'date' },
                            body: {
                                type: 'text',
                                analyzer: 'standard'
                            },
                            bodyPlain: {
                                type: 'text',
                                analyzer: 'standard'
                            },
                            uid: { type: 'integer' },
                            flags: { type: 'keyword' },
                            category: { type: 'keyword' },
                            priority: { type: 'keyword' },
                            tags: { type: 'keyword' },
                            isProcessed: { type: 'boolean' },
                            receivedAt: { type: 'date' },
                            createdAt: { type: 'date' }
                        }
                    },
                    settings: {
                        number_of_shards: 1,
                        number_of_replicas: 0,
                        'index.mapping.total_fields.limit': 2000
                    }
                });
                console.log(`📝 Created Elasticsearch index: ${this.indexName}`);
            } else {
                console.log(`📝 Elasticsearch index already exists: ${this.indexName}`);
            }
        } catch (error) {
            console.error('Error creating Elasticsearch index:', error);
            throw error;
        }
    }

    // ===================
    // DOCUMENT OPERATIONS
    // ===================

    async uploadOne(email: EmailEvent, docId?: string, categorization?: { category: string; priority: string; tags: string[] }): Promise<string> {
        try {
            const documentId = docId || this.generateDocId(email);
            const document = this.convertEmailToDocument(email, categorization);

            const response = await this.client.index({
                index: this.indexName,
                id: documentId,
                body: document,
                refresh: 'wait_for'
            });

            console.log(`📝 Indexed document: ${documentId}`);
            return documentId;
        } catch (error) {
            console.error('Error indexing document:', error);
            throw error;
        }
    }

    public async emailExists(email: EmailEvent): Promise<boolean> {
        const docId = this.generateDocId(email);
        try {
            const exists = await this.client.exists({
                index: this.indexName,
                id: docId,
            });
            return exists;
        } catch (error) {
            console.error(`Error checking for email existence with doc ID ${docId}:`, error);
            return false;
        }
    }

    // ===================
    // SEARCH OPERATIONS
    // ===================
    async search(query: string, options: SearchOptions = {}): Promise<{ hits: any[]; total: number }> {
        try {
            const {
                from = 0,
                size = 20,
                sortBy = 'receivedAt',
                sortOrder = 'desc',
                filters = {}
            } = options;

            const fieldsToSearch = [
                'subject^3',
                'body',
                'bodyPlain',
                'text',
                'fromAddress',
                'fromName',
                'toAddress',
                'toName',
                'accountEmail',
                'emailType',
                'messageId',
                'flags'
            ];

            const boolQuery: any = {};

            if (query.trim()) {
                boolQuery.should = [
                    {
                        multi_match: {
                            query,
                            fields: fieldsToSearch,
                            type: 'best_fields',
                            operator: 'or'
                        }
                    }
                ];
                boolQuery.minimum_should_match = 1;
            }

            // Add filters
            if (Object.keys(filters).length > 0) {
                boolQuery.filter = Object.entries(filters).map(([field, value]) => ({
                    term: { [`${field}.keyword`]: value } // Use `.keyword` for exact matches
                }));
            }

            const searchBody: any = {
                query: Object.keys(boolQuery).length > 0 ? { bool: boolQuery } : { match_all: {} },
                sort: [{ [sortBy]: { order: sortOrder } }],
                from,
                size
            };

            const response = await this.client.search({
                index: this.indexName,
                body: searchBody
            });

            const hits = response.hits.hits.map((hit: any) => ({
                id: hit._id,
                score: hit._score,
                ...hit._source
            }));

            const total = response.hits.total;
            return {
                hits,
                total: typeof total === 'number' ? total : (total?.value ?? 0)
            };
        } catch (error) {
            console.error('Error searching emails:', error);
            throw error;
        }
    }

    public async searchEmails(userId: string, query: string, from: number = 0, size: number = 10): Promise<any[]> {
        if (!this.isInitialized) {
            throw new Error("Elasticsearch service is not initialized.");
        }

        try {
            // Get user's email accounts for authorization
            const { databaseService } = await import('./databaseService');
            const userImapAccounts = await databaseService.getImapAccountsByUserId(parseInt(userId));
            const userEmails = userImapAccounts.map(account => account.account_mail);

            if (userEmails.length === 0) {
                return [];
            }

            const searchBody = {
                query: {
                    bool: {
                        must: [
                            // User authorization filter
                            {
                                terms: {
                                    "accountEmail.keyword": userEmails
                                }
                            },
                            // Search query
                            {
                                multi_match: {
                                    query: query,
                                    fields: [
                                        'subject^3',
                                        'body',
                                        'bodyPlain',
                                        'fromAddress',
                                        'fromName^2',
                                        'toAddress',
                                        'toName'
                                    ],
                                    type: 'best_fields',
                                    operator: 'or',
                                    fuzziness: 'AUTO'
                                }
                            }
                        ]
                    }
                },
                sort: [
                    { emailDate: { order: "desc" } }
                ],
                from: from,
                size: size,
                _source: {
                    excludes: ["body"] // Exclude large body field from search results for performance
                }
            };

            const response = await this.client.search({
                index: this.indexName,
                from: from,
                size: size,
                sort: [
                    { emailDate: { order: "desc" } }
                ],
                _source: {
                    excludes: ["body"]
                },
                query: {
                    bool: {
                        must: [
                            {
                                terms: {
                                    "accountEmail.keyword": userEmails
                                }
                            },
                            {
                                multi_match: {
                                    query: query,
                                    fields: [
                                        'subject^3',
                                        'body',
                                        'bodyPlain',
                                        'fromAddress',
                                        'fromName^2',
                                        'toAddress',
                                        'toName'
                                    ],
                                    type: 'best_fields',
                                    operator: 'or',
                                    fuzziness: 'AUTO'
                                }
                            }
                        ]
                    }
                }
            });

            return response.hits.hits.map((hit: any) => ({
                id: hit._id,
                ...hit._source
            }));
        } catch (error) {
            console.error('Error searching emails in Elasticsearch:', error);
            throw error;
        }
    }

    /**
     * Raw search for emails (for advanced queries from routes).
     */
    async searchEmailsRaw(params: any): Promise<any> {
        if (!this.isInitialized) {
            throw new Error("Elasticsearch service is not initialized.");
        }
        return this.client.search(params);
    }

    // ===================
    // PRIVATE HELPER METHODS
    // ===================

    private generateDocId(email: EmailEvent): string {
        return `${email.accountEmail}_${email.uid}_${Buffer.from(email.messageId).toString('base64').replace(/[/+=]/g, '_')}`;
    }

    private convertEmailToDocument(email: EmailEvent, categorization?: { category: string; priority: string; tags: string[] }): EmailDocument {
        return {
            accountEmail: email.accountEmail,
            emailType: 'received', // will change this later ( @TODO)
            subject: email.subject || '[No Subject]',
            fromAddress: this.extractEmailAddresses(email.from || []),
            fromName: this.extractEmailNames(email.from || []),
            toAddress: email.to ? this.extractEmailAddresses(email.to) : null,
            toName: email.to ? this.extractEmailNames(email.to) : null,
            messageId: email.messageId,
            emailDate: email.date || new Date(),
            body: email.body || '',
            bodyPlain: this.extractPlainText(email.body || ''),
            uid: email.uid,
            flags: email.flags || [],
            category: categorization?.category || null,
            priority: categorization?.priority || null,
            tags: categorization?.tags || [],
            isProcessed: !!categorization,
            receivedAt: email.receivedAt,
            createdAt: new Date()
        };


    }

    private extractEmailAddresses(addresses: Array<{ name?: string; address: string }>): string[] {
        return addresses.map(addr => addr.address);
    }

    private extractEmailNames(addresses: Array<{ name?: string; address: string }>): string[] {
        return addresses.map(addr => addr.name || '').filter(name => name);
    }

    private extractPlainText(html: string): string {
        // Basic HTML to plain text conversion
        return html
            .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
            .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
            .replace(/<[^>]*>/g, '')
            .replace(/&nbsp;/g, ' ')
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"')
            .replace(/\s+/g, ' ')
            .trim();
    }

    // ===================
    // EVENT HANDLERS
    // ===================

    private async handleEmailCategorized(categorization: any): Promise<void> {
        try {
            const docId = this.generateDocId(categorization.email);
            await this.uploadOne(categorization.email, docId, {
                category: categorization.category,
                priority: categorization.priority,
                tags: categorization.tags || []
            });
            console.log(`✅ Indexed categorized email: "${categorization.email.subject}"`);
            emailEventBus.emit(EMAIL_EVENTS.EMAIL_INDEXED, { email: categorization.email });
        } catch (error) {
            console.error('Error handling categorized email for indexing:', error);
            emailEventBus.emitEmailError(error as Error, categorization.email);
        }
    }
}

// Export singleton instance
export const elasticsearchService = new ElasticsearchService();

