import { ImapFlow } from 'imapflow'

interface AccountType {
    host: string;
    port: number;
    secure: boolean;
    auth: {
        user: string;
        pass: string;
    };
}

// Connect account 
const connectAccount = (account: AccountType) => {
    const client = new ImapFlow(account);
    return client;
}

// Fetch All Emails 
const FetchAllEmails = async (client: ImapFlow) => {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    await client.connect();
    const lock = await client.getMailboxLock('INBOX');
    try {
        const messages = await client.search({
            since: thirtyDaysAgo
        });
        return messages;
    } finally {
        lock.release();
    }
}

// Fetch Sent Mails
const FetchSentEmails = async (client: ImapFlow) => {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    await client.connect();
    const lock = await client.getMailboxLock('Sent');
    try {
        const messages = await client.search({
            since: thirtyDaysAgo
        });
        return messages;
    } finally {
        lock.release();
    }
}


