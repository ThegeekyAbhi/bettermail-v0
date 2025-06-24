import { elasticsearchService } from './elasticsearchService';
import { pineconeService } from './pineconeServices';
import { geminiService } from './geminiService';
import { databaseService } from './databaseService';
import { webhookService } from './webhookService';
import { imapService } from './imapService';

class ServiceManager {
    public async initialize(): Promise<void> {
        try {
            console.log('Initializing all services...');

            // Initialize services
            await elasticsearchService.initialize();
            await pineconeService.initialize();
            await webhookService.initialize();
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
            const imapAccounts = await databaseService.getImapAccountsByUserId(userId);
            if (imapAccounts.length === 0) {
                console.log(`No IMAP accounts found for user ${userId}`);
                return;
            }
            console.log(`Found ${imapAccounts.length} IMAP account(s) for user ${userId}`);
            for (const account of imapAccounts) {
                await imapService.syncAccountEmails(account);
            }
            console.log(`✅ Email sync completed for user ${userId}`);
        } catch (error) {
            console.error(`❌ Error syncing emails for user ${userId}:`, error);
        }
    }

    private async startImapListenersForUser(userId: number): Promise<void> {
        try {
            const imapAccounts = await databaseService.getImapAccountsByUserId(userId);
            if (imapAccounts.length === 0) {
                return;
            }
            console.log(`👂 Starting IMAP listeners for ${imapAccounts.length} account(s) for user ${userId}`);
            for (const account of imapAccounts) {
                imapService.startListenerForAccount(account);
            }
        } catch (error) {
            console.error(`❌ Error starting IMAP listeners for user ${userId}:`, error);
        }
    }

    public async startImapListeners(): Promise<void> {
        try {
            console.log('👂 Attempting to start IMAP listeners for all users...');
            const userIds = await databaseService.getAllUserIds();
            if (userIds.length === 0) {
                console.log('No users found to start IMAP listeners for.');
                return;
            }
            console.log(`Found ${userIds.length} users. Kicking off listeners...`);
            for (const userId of userIds) {
                this.startImapListenersForUser(userId);
            }
            console.log('✅ IMAP listeners initiated for all users.');
        } catch (error) {
            console.error('❌ A top-level error occurred while starting IMAP listeners for all users:', error);
        }
    }
}

export const serviceManager = new ServiceManager();
