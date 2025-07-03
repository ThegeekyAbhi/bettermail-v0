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
    id: string;
    from: {
        name: string;
        email: string;
    };
    to: string[];
    subject: string;
    body: string;
    html?: string;
    text?: string;
    time: string;
    date: string;
    isRead: boolean;
    isStarred: boolean;
    folder: string;
    labels?: string[];
    hasAttachment: boolean;
    attachments?: {
        name: string;
        size: string;
        type: string;
        content?: string;
    }[];
}

export interface EmailSearchResults {
    results: Email[];
    total: number;
}

export interface EmailListResponse {
    emails: Email[];
    total: number;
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
}
