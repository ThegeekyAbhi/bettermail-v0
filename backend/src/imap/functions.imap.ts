import { ImapFlow } from 'imapflow'
import { emailEventBus, type EmailEvent, EMAIL_EVENTS } from '../events/emailEventBus';
export interface AccountType {
    host: string;
    port: number;
    secure: boolean;
    auth: {
        user: string;
        pass: string;
    };
}

// Connect account 
export const connectAccount = (account: AccountType) => {
    const client = new ImapFlow(account);
    return client;
}

// Fetch All Emails 
export const FetchAllEmails = async (client: ImapFlow) => {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const lock = await client.getMailboxLock('INBOX');
    try {
        const messages = [];
        for await (const msg of client.fetch({ since: thirtyDaysAgo }, { envelope: true, source: true })) {
            messages.push({
                subject: msg.envelope?.subject,
                from: msg.envelope?.from,
                date: msg.envelope?.date,
            });
        }
        return messages;
    } finally {
        lock.release();
    }
}

// Fetch Sent Mails
export const FetchSentEmails = async (client: ImapFlow) => {
    const mailboxName = '[Gmail]/Sent Mail';
    const lock = await client.getMailboxLock(mailboxName);
    try {
        // console.log(`Successfully locked mailbox: "${mailboxName}"`);

        if (client.mailbox && typeof client.mailbox === 'object') {
            const mb = client.mailbox as any;
            // console.log(`Mailbox details: path=${mb.path}, total messages=${mb.messages}`);
            if (mb.messages === 0) {
                // console.log('The mailbox is empty. No emails to fetch.');
                return [];
            }
        }

        const messages = [];
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        // console.log('Fetching sent emails from the last 30 days...');

        for await (const msg of client.fetch({ since: thirtyDaysAgo }, { envelope: true, source: true })) {
            // console.log(`  - Processing sent message with subject: "${msg.envelope?.subject}"`);
            messages.push({
                subject: msg.envelope?.subject,
                from: msg.envelope?.from,
                to: msg.envelope?.to,
                replyTo: msg.envelope?.replyTo,
                inReplyTo: msg.envelope?.inReplyTo,
                date: msg.envelope?.date,
            });
        }

        console.log(`Finished fetching. Found ${messages.length} sent emails from the last 30 days.`);
        return messages;
    } catch (err) {
        console.error(`An error occurred in FetchSentEmails:`, err);
        return []; // Return empty array on error
    }
    finally {
        console.log(`Releasing lock for mailbox: "${mailboxName}"`);
        lock.release();
    }
}

// List all mailboxes
export const ListMailboxes = async (client: ImapFlow) => {
    const mailboxes = await client.list();
    console.log('Available mailboxes:');
    mailboxes.forEach(mailbox => {
        console.log(`- ${mailbox.path}`);
    });
    return mailboxes.map(m => m.path);
};


// Helper function to convert the email Recived in EmailEvent' fromat
const convertToEmailEvent = (msg: any, accountEmail: string, userId: number): EmailEvent => {
    return {
        accountEmail,
        userId,
        subject: msg.envelope?.subject || '[No Subject]',
        from: msg.envelope?.from || [{ address: 'unknown@unknown.com' }],
        to: msg.envelope?.to || [],
        date: msg.envelope?.date || new Date(),
        messageId: msg.envelope?.messageId || `${Date.now()}@unknown`,
        body: msg.source?.toString() || '',
        uid: msg.uid,
        flags: msg.flags ? Array.from(msg.flags) : [],
        receivedAt: new Date()
    };
};

export const syncEmails = async (client: ImapFlow, accountEmail: string, userId: number) => {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const lock = await client.getMailboxLock('INBOX');
    try {
        console.log(`[${accountEmail}] Fetching emails from the last 30 days for user ${userId}...`);
        let count = 0;
        for await (const msg of client.fetch({ since: thirtyDaysAgo }, { envelope: true, source: true, uid: true, flags: true })) {
            const emailEvent = convertToEmailEvent(msg, accountEmail, userId);
            emailEventBus.emit(EMAIL_EVENTS.NEW_EMAIL, emailEvent);
            count++;
        }
        console.log(`[${accountEmail}] Fetched and emitted ${count} emails.`);
    } catch (err) {
        console.error(`[${accountEmail}] Error fetching emails:`, err);
        emailEventBus.emitEmailError(err as Error, { accountEmail, userId });
    } finally {
        lock.release();
    }
};


export const listenForNewEmails = async (client: ImapFlow, accountEmail: string, userId: number) => {
    // Ensure we are in the INBOX
    await client.getMailboxLock('INBOX');
    // console.log(`[${accountEmail}] Now in IDLE mode, listening for new emails in INBOX...`);

    client.on('exists', async (data) => {
        // console.log(`[${accountEmail}] Mailbox updated. New total: ${data.count}. Previous total: ${data.prevCount}`);
        if (data.count > data.prevCount) {
            const newMessagesCount = data.count - data.prevCount;
            // console.log(`[${accountEmail}] Received ${newMessagesCount} new email(s).`);

            // Fetch the new messages
            const sequence = `${data.prevCount + 1}:${data.count}`;
            // console.log(`[${accountEmail}] Fetching messages in sequence: ${sequence}`);
            try {
                for await (const msg of client.fetch(sequence, {
                    envelope: true,
                    source: true,
                    uid: true,
                    flags: true
                })) {
                    // Convert to EmailEvent and emit instead of console.log
                    const emailEvent = convertToEmailEvent(msg, accountEmail, userId);
                    emailEventBus.emit(EMAIL_EVENTS.NEW_EMAIL, emailEvent);
                }
            } catch (err) {
                console.error(`[${accountEmail}] Error fetching new emails:`, err);
                emailEventBus.emitEmailError(err as Error, { accountEmail, userId });
            }
        }
    });

    // Start IDLE. This promise never resolves unless idle is stopped.
    await client.idle();
};
