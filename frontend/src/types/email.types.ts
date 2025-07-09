// Type definitions for email-related data

export interface IMAPAccount {
    id: string;
    account_mail: string;
    imap_host: string;
    user_port: number;
    tls: boolean;
    user_id: string;
    created_at: string;
}

export interface Email {
    folder: boolean;
    id: string;
    accountEmail: string;
    emailType: string;
    subject: string;
    fromAddress: string[];
    fromName: string[];
    toAddress: string[];
    toName: string[];
    messageId: string;
    emailDate: string;
    body: string;
    bodyPlain: string;
    uid: number;
    flags: string[];
    category: string;
    priority: string;
    tags: string[];
    isProcessed: boolean;
    receivedAt: string;
    createdAt: string;
}

export interface EmailSearchResults {
    results: Email[];
    total: number;
}

export interface EmailListResponse {
    emails: Email[];
    total: number;
    nextCursor?: string; // For infinite scroll
    hasMore?: boolean;   // Whether there are more emails to load
    page?: number;       // Only for traditional pagination
}

// Request and response types
export interface AddImapAccountParams {
    account_mail: string;
    account_pass: string;
    imap_host: string;
    user_port: number;
    tls: boolean;
}

export interface UpdateImapAccountParams extends AddImapAccountParams { }

export interface GetEmailsParams {
    folder?: string;
    label?: string;
    isStarred?: boolean;
    page?: number;
    limit?: number;
    accountId?: string;
    cursor?: string; // For infinite scroll
}
