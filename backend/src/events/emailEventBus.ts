import { EventEmitter } from 'events';

// Define the structure of email data
export interface EmailEvent {
    // Basic email info
    accountEmail: string;
    subject: string;
    from: Array<{ name?: string; address: string }>;
    to?: Array<{ name?: string; address: string }>;
    date: Date;
    messageId: string;

    // Email content
    body?: string;
    bodyStructure?: any;

    // IMAP specific
    uid: number;
    flags?: string[];

    // Additional metadata
    receivedAt: Date;
}

// Define categorization result
export interface EmailCategorization {
    email: EmailEvent;
    category: string;
    confidence: number;
    tags?: string[];
    priority?: 'low' | 'medium' | 'high';
}

// Define AI suggestion result
export interface EmailSuggestion {
    email: EmailEvent;
    suggestions: string[];
    similarEmails?: Array<{
        subject: string;
        similarity: number;
    }>;
}

// Create and configure the event bus
class EmailEventBus extends EventEmitter {
    constructor() {
        super();

        // Increase max listeners to handle multiple services
        this.setMaxListeners(20);

        // Add error handling for the event bus
        this.on('error', (error) => {
            console.error('❌ Event Bus Error:', error);
        });

        // Log when events are emitted (useful for debugging)
        const originalEmit = this.emit;
        this.emit = function (event: string | symbol, ...args: any[]) {
            if (process.env.NODE_ENV === 'development') {
                console.log(`🔔 Event emitted: ${String(event)}`);
            }
            return originalEmit.call(this, event, ...args);
        };
    }

    // Helper methods for type-safe event emission
    emitNewEmail(emailData: EmailEvent): boolean {
        return this.emit('newEmail', emailData);
    }

    emitEmailCategorized(categorization: EmailCategorization): boolean {
        return this.emit('emailCategorized', categorization);
    }

    emitEmailSuggestions(suggestions: EmailSuggestion): boolean {
        return this.emit('emailSuggestions', suggestions);
    }

    emitEmailSaved(emailData: EmailEvent, databaseId: number): boolean {
        return this.emit('emailSaved', { email: emailData, databaseId });
    }

    emitEmailError(error: Error, emailData?: Partial<EmailEvent>): boolean {
        return this.emit('emailError', { error, emailData });
    }
}

// Create a singleton instance
export const emailEventBus = new EmailEventBus();

// Export event names as constants to avoid typos
export const EMAIL_EVENTS = {
    NEW_EMAIL: 'newEmail',
    EMAIL_CATEGORIZED: 'emailCategorized',
    EMAIL_SUGGESTIONS: 'emailSuggestions',
    EMAIL_SAVED: 'emailSaved',
    EMAIL_ERROR: 'emailError',
    EMAIL_PROCESSED: 'emailProcessed',
    EMAIL_INDEXED: 'emailIndexed'
} as const;

export type EmailEventType = keyof typeof EMAIL_EVENTS;