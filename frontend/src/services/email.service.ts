import apiClient from './api';
import type {
    IMAPAccount,
    Email,
    EmailSearchResults,
    EmailListResponse,
    AddImapAccountParams,
    UpdateImapAccountParams,
    GetEmailsParams
} from '../types/email.types';

// Email Account Functions
export const getImapAccounts = async (): Promise<IMAPAccount[]> => {
    const response = await apiClient.get('/imap/accounts');
    return response.data;
};

export const addImapAccount = async (account: AddImapAccountParams): Promise<IMAPAccount> => {
    const response = await apiClient.post('/imap/add', account);
    return response.data.account;
};

export const updateImapAccount = async (
    id: string,
    account: UpdateImapAccountParams
): Promise<IMAPAccount> => {
    const response = await apiClient.put(`/imap/${id}`, account);
    return response.data;
};

export const deleteImapAccount = async (id: string): Promise<void> => {
    await apiClient.delete(`/imap/${id}`);
};

// Email Operations
export const syncEmails = async (accountId: string): Promise<{ message: string }> => {
    const response = await apiClient.post('/email/sync', { accountId });
    return response.data;
};

export const startImapListener = async (): Promise<{ message: string }> => {
    const response = await apiClient.post('/email/start-listener');
    return response.data;
};

export const searchEmails = async (query: string): Promise<EmailSearchResults> => {
    const response = await apiClient.post('/email/search', { query });
    return response.data;
};

export const getEmails = async (params: GetEmailsParams): Promise<EmailListResponse> => {
    const response = await apiClient.get('/email/list', { params });
    return response.data;
};

export const getEmailById = async (emailId: string, accountId?: string): Promise<Email> => {
    const response = await apiClient.get(`/email/preview/${emailId}`, {
        // Pass accountId for explicit authorization on the backend
        params: { accountId }
    });

    console.log("Called email Preview and got response as : ", response);

    return response.data.email;
};

export const summarizeThread = async (thread: string): Promise<{ summary: string }> => {
    const response = await apiClient.post('/email/summarize', { thread });
    return response.data;
};

export const categorizeEmails = async (emails: Email[]): Promise<{ categories: Record<string, string[]> }> => {
    const response = await apiClient.post('/email/categorize', { emails });
    return response.data;
};

// Webhook Management
export const addWebhook = async (webhookUrl: string): Promise<{ message: string }> => {
    const response = await apiClient.post('/user/webhook', { webhook_url: webhookUrl });
    return response.data;
};

export const deleteWebhook = async (webhookUrl: string): Promise<{ message: string }> => {
    const response = await apiClient.delete('/user/webhook', {
        data: { webhook_url: webhookUrl }
    });
    return response.data;
};

export const summarizeEmail = async (emailId: string): Promise<{ summary: string }> => {
    const response = await apiClient.post('/email/summarize', { emailId });
    return response.data;
};

export interface SendEmailRequest {
    to: string;
    cc?: string;
    bcc?: string;
    subject: string;
    content: string;
    accountId?: string;
}

export interface SendEmailResponse {
    message: string;
    from: string;
}

export const sendEmail = async (emailData: SendEmailRequest): Promise<SendEmailResponse> => {
    const response = await apiClient.post('/email/send', emailData);
    return response.data;
};
