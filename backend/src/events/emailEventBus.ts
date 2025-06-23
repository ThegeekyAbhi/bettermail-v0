import EventEmitter from 'events';

// Define event names as constants
export const EMAIL_EVENTS = {
    NEW_EMAIL: 'new-email', // Raw email fetched
    EMAIL_CATEGORIZED: 'email-categorized', // Email classified by AI
    EMAIL_INDEXED: 'email-indexed',     // Email stored in Elasticsearch
    EMAIL_EMBEDDED: 'email-embedded',    // Email vector stored in Pinecone
    EMAIL_PROCESSING_ERROR: 'email-processing-error' // General error
} as const;

// Type for the keys of the EMAIL_EVENTS object
export type EmailEventName = typeof EMAIL_EVENTS[keyof typeof EMAIL_EVENTS];

// Interface for a standard email object (simplified)
export interface EmailEvent {
    userId: number; // The user this email belongs to
    accountEmail: string;
    subject: string | undefined;
    from: Array<{ name?: string; address: string }> | undefined;
    to: Array<{ name?: string; address: string }> | undefined;
    messageId: string;
    date: Date | undefined;
    body: string | undefined;
    uid: number;
    flags: string[] | undefined;
    receivedAt: Date;
}

// Interface for the payload of the EMAIL_CATEGORIZED event
export interface CategorizedEmailEvent {
    email: EmailEvent;
    category: string;
    priority: string;
    tags: string[];
}

// Interface for the payload of the EMAIL_INDEXED event
export interface IndexedEmailEvent {
    email: EmailEvent;
}

// Interface for the payload of the EMAIL_EMBEDDED event
export interface EmbeddedEmailEvent {
    email: EmailEvent;
    pineconeId: string;
}

// Interface for the payload of the EMAIL_PROCESSING_ERROR event
export interface EmailErrorEvent {
    error: Error;
    email: Partial<EmailEvent>;
    stage: 'categorization' | 'indexing' | 'embedding' | 'unknown';
}

// Type-safe event emitter
class EmailEventBus extends EventEmitter {
    emit(event: EmailEventName, ...args: any[]): boolean {
        return super.emit(event, ...args);
    }

    on(event: EmailEventName, listener: (...args: any[]) => void): this {
        return super.on(event, listener);
    }

    emitEmailError(error: Error, email: Partial<EmailEvent>, stage: EmailErrorEvent['stage'] = 'unknown') {
        this.emit(EMAIL_EVENTS.EMAIL_PROCESSING_ERROR, { error, email, stage });
    }
}

// Export a singleton instance
export const emailEventBus = new EmailEventBus();