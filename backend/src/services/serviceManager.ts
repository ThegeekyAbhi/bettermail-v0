import { elasticsearchService } from './elasticsearchService';
import { pineconeService } from './pineconeServices';
import { geminiService } from './geminiService';
import { databaseService } from './databaseService';
import { webhookService } from './webhookService';
import { imapService } from './imapService';

class ServiceManager {
    public async initializeServices(): Promise<void> {
        try {
            console.log('Initializing all services...');

            // Initialize Elasticsearch Service
            await elasticsearchService.initialize();

            // Initialize Pinecone Service
            await pineconeService.initialize();

            // Initialize Webhook Service
            await webhookService.initialize();

            // Gemini Service is initialized in its constructor, but we can log it
            console.log('Gemini Service is ready.');

            console.log('All services initialized successfully.');
        } catch (error) {
            console.error('Failed to initialize services:', error);
            process.exit(1); // Exit if essential services fail
        }
    }

    public async syncUserEmails(userId: number): Promise<void> {
        try {
            console.log(`🔄 Starting email sync for user ${userId}...`);

            // Get user's IMAP accounts from database
            const imapAccounts = await databaseService.getImapAccountsByUserId(userId);

            if (imapAccounts.length === 0) {
                console.log(`No IMAP accounts found for user ${userId}`);
                return;
            }

            console.log(`Found ${imapAccounts.length} IMAP account(s) for user ${userId}`);

            // Sync emails for each account
            for (const account of imapAccounts) {
                await imapService.syncAccountEmails(account);
            }

            console.log(`✅ Email sync completed for user ${userId}`);
        } catch (error) {
            console.error(`❌ Error syncing emails for user ${userId}:`, error);
        }
    }

    public async startImapListeners(userId: number): Promise<void> {
        try {
            console.log(`👂 Starting IMAP listeners for user ${userId}...`);
            const imapAccounts = await databaseService.getImapAccountsByUserId(userId);

            if (imapAccounts.length === 0) {
                console.log(`No IMAP accounts found for user ${userId} to start listeners.`);
                return;
            }

            console.log(`Found ${imapAccounts.length} IMAP account(s) to listen to for user ${userId}`);

            // Start listeners for each account
            for (const account of imapAccounts) {
                // No need to await this, as we want them to run in the background
                imapService.startListenerForAccount(account);
            }

            console.log(`✅ IMAP listeners started for user ${userId}`);
        } catch (error) {
            console.error(`❌ Error starting IMAP listeners for user ${userId}:`, error);
        }
    }
}

export const serviceManager = new ServiceManager();
