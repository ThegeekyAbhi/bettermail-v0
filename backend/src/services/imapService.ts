import { ImapFlow } from 'imapflow';
import { listenForNewEmails, syncEmails } from '../imap/functions.imap';
import type { ImapAccount } from '../types';

class ImapService {
    private clients: Map<string, ImapFlow> = new Map();

    public async syncAccountEmails(account: ImapAccount): Promise<void> {
        console.log(`Syncing emails for ${account.account_mail}`);
        const client = new ImapFlow({
            host: account.imap_host,
            port: account.user_port,
            secure: account.tls,
            auth: {
                user: account.account_mail,
                pass: account.account_pass,
            },
            logger: false,
        });

        try {
            await client.connect();
            console.log(`IMAP connection successful for ${account.account_mail}`);
            await syncEmails(client, account.account_mail, account.user_id);
        } catch (err) {
            console.error(`Failed to sync emails for ${account.account_mail}:`, err);
        } finally {
            await client.logout();
        }
    }

    public async startListenerForAccount(account: ImapAccount): Promise<void> {
        console.log(`Starting IMAP listener for ${account.account_mail}`);
        const client = new ImapFlow({
            host: account.imap_host,
            port: account.user_port,
            secure: account.tls,
            auth: {
                user: account.account_mail,
                pass: account.account_pass,
            },
            logger: false, // Set to true for verbose logging
        });

        this.clients.set(account.account_mail, client);

        client.on('error', (err) => {
            console.error(`IMAP Error for ${account.account_mail}:`, err);
        });

        try {
            await client.connect();
            console.log(`IMAP connection successful for ${account.account_mail}`);
            // The listenForNewEmails function will start the IDLE command
            listenForNewEmails(client, account.account_mail, account.user_id);
        } catch (err) {
            console.error(`Failed to connect or start listener for ${account.account_mail}:`, err);
        }
    }

    public stopListenerForAccount(email: string): void {
        const client = this.clients.get(email);
        if (client) {
            console.log(`Stopping IMAP listener for ${email}`);
            client.logout();
            this.clients.delete(email);
        }
    }

    public stopAllListeners(): void {
        console.log('Stopping all IMAP listeners...');
        for (const email of this.clients.keys()) {
            this.stopListenerForAccount(email);
        }
    }

    public async testConnection(account: Omit<ImapAccount, 'id' | 'user_id'>): Promise<boolean> {
        const client = new ImapFlow({
            host: account.imap_host,
            port: account.user_port,
            secure: account.tls,
            auth: {
                user: account.account_mail,
                pass: account.account_pass,
            },
            logger: false,
        });

        try {
            await client.connect();
            await client.logout();
            return true;
        } catch (err) {
            console.error(`IMAP connection test failed for ${account.account_mail}:`, err);
            return false;
        }
    }
}

export const imapService = new ImapService();