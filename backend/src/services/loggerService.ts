import { emailEventBus, EMAIL_EVENTS, type EmailEvent, type EmailCategorization } from '../events/emailEventBus';

class LoggerService {
    private isInitialized = false;

    constructor() {
        this.setupEventListeners();
    }

    private setupEventListeners() {
        // Listen for new emails
        emailEventBus.on(EMAIL_EVENTS.NEW_EMAIL, this.handleNewEmail.bind(this));

        // Listen for email categorization
        emailEventBus.on(EMAIL_EVENTS.EMAIL_CATEGORIZED, this.handleEmailCategorized.bind(this));

        // Listen for email saved events
        emailEventBus.on(EMAIL_EVENTS.EMAIL_SAVED, this.handleEmailSaved.bind(this));

        // Listen for errors
        emailEventBus.on(EMAIL_EVENTS.EMAIL_ERROR, this.handleEmailError.bind(this));
    }

    initialize(): void {
        if (this.isInitialized) {
            console.log('⚠️  Logger Service already initialized');
            return;
        }

        console.log('📝 Logger Service initialized');
        this.isInitialized = true;
    }

    private handleNewEmail(email: EmailEvent): void {
        console.log('\n=== 📧 NEW EMAIL RECEIVED ===');
        console.log(`Account: ${email.accountEmail}`);
        console.log(`Subject: ${email.subject || '[No Subject]'}`);
        console.log(`From: ${this.formatEmailAddresses(email.from || [])}`);
        console.log(`Date: ${email.date ? email.date.toLocaleString() : 'N/A'}`);
        console.log(`Message ID: ${email.messageId}`);
        console.log(`UID: ${email.uid}`);
        if (email.flags && email.flags.length > 0) {
            console.log(`Flags: ${email.flags.join(', ')}`);
        }
        console.log('============================\n');
    }

    private handleEmailCategorized(categorization: EmailCategorization): void {
        console.log(`🏷️  Email categorized: "${categorization.email.subject}" → ${categorization.category} (confidence: ${categorization.confidence})`);

        if (categorization.tags && categorization.tags.length > 0) {
            console.log(`   Tags: ${categorization.tags.join(', ')}`);
        }

        if (categorization.priority) {
            console.log(`   Priority: ${categorization.priority}`);
        }
    }

    private handleEmailSaved(data: { email: EmailEvent; databaseId: number }): void {
        console.log(`💾 Email saved to database: "${data.email.subject}" (ID: ${data.databaseId})`);
    }

    private handleEmailError(data: { error: Error; emailData?: Partial<EmailEvent> }): void {
        console.error('❌ Email Processing Error:');
        console.error(`   Error: ${data.error.message}`);

        if (data.emailData) {
            console.error(`   Email: ${data.emailData.subject || '[Unknown Subject]'}`);
            console.error(`   Account: ${data.emailData.accountEmail || '[Unknown Account]'}`);
        }

        if (process.env.NODE_ENV === 'development') {
            console.error('   Stack:', data.error.stack);
        }
    }

    private formatEmailAddresses(addresses: Array<{ name?: string; address: string }>): string {
        return addresses
            .map(addr => addr.name ? `${addr.name} <${addr.address}>` : addr.address)
            .join(', ');
    }

    // Method to log custom messages
    logInfo(message: string): void {
        console.log(`ℹ️  ${message}`);
    }

    logWarning(message: string): void {
        console.warn(`⚠️  ${message}`);
    }

    logError(message: string, error?: Error): void {
        console.error(`❌ ${message}`);
        if (error && process.env.NODE_ENV === 'development') {
            console.error('   Stack:', error.stack);
        }
    }
}

// Export a singleton instance
export const loggerService = new LoggerService();