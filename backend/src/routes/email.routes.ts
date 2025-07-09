import { Router, type Request, type Response } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware';
import { imapService } from '../services/imapService';
import { databaseService } from '../services/databaseService';
import { elasticsearchService } from '../services/elasticsearchService';
import { encryptionService } from '../services/encryptionService';
import { geminiService } from '../services/geminiService';
import { EmailSender } from '../services/nodemailerService';

const router = Router();

// Sync emails for the authenticated user
router.post('/sync', authMiddleware, async (req: Request, res: Response) => {
    const userId = req.user!.id;
    const imapAccounts = await databaseService.getImapAccountsByUserId(userId);
    if (!imapAccounts || imapAccounts.length === 0) {

        res.status(404).json({ message: 'No IMAP accounts found for this user.' });
        return;
    }
    try {
        for (const account of imapAccounts) {
            const decryptedAccount = {
                ...account,
                account_pass: encryptionService.decrypt(account.account_pass)
            };
            await imapService.syncAccountEmails(decryptedAccount);
        }
        res.json({ message: 'Email sync started for all accounts.' });
        return;
    } catch (error) {
        console.error('Error syncing emails:', error);
        res.status(500).json({ message: 'Failed to sync emails.' });
        return;
    }
});

// Start IMAP listener for the authenticated user
router.post('/start-listener', authMiddleware, async (req: Request, res: Response) => {
    const userId = req.user!.id;
    const imapAccounts = await databaseService.getImapAccountsByUserId(userId);
    if (!imapAccounts || imapAccounts.length === 0) {
        res.status(404).json({ message: 'No IMAP accounts found for this user.' });
        return;
    }
    try {
        for (const account of imapAccounts) {
            const decryptedAccount = {
                ...account,
                account_pass: encryptionService.decrypt(account.account_pass)
            };
            await imapService.startListenerForAccount(decryptedAccount);
        }
        res.json({ message: 'IMAP listeners started for all accounts.' });
        return;
    } catch (error) {
        console.error('Error starting IMAP listeners:', error);
        res.status(500).json({ message: 'Failed to start IMAP listeners.' });
        return;
    }
});

// Search emails using Elasticsearch
router.post('/search', authMiddleware, async (req: Request, res: Response) => {
    const userId = req.user!.id;
    const { query } = req.body;
    if (!query) {
        res.status(400).json({ message: 'Search query is required.' });
        return;
    }
    try {
        const results = await elasticsearchService.searchEmails(String(userId), query);
        res.json({ results });
        return;
    } catch (error: unknown) {
        // Handle error with unknown type
        if (error instanceof Error) {
            console.error('Error searching emails:', error.message);
        }
        res.status(500).json({ message: 'Failed to search emails.' });
        return;
    }
});

// Summarize an email (AI-powered)
router.post('/summarize', authMiddleware, async (req: Request, res: Response) => {
    const userId = req.user!.id;
    const { emailId } = req.body;

    if (!emailId) {
        res.status(400).json({ message: 'Email ID is required.' });
        return;
    }

    try {
        // Get the email from Elasticsearch
        const result = await elasticsearchService.client.get({
            index: process.env.ELASTICSEARCH_INDEX!,
            id: emailId as string
        });

        const source = result._source as {
            accountEmail: string;
            subject: string;
            body: string;
            fromAddress: string[];
            toAddress: string[];
            emailDate: string;
        } | undefined;

        if (!result.found || !source) {
            res.status(404).json({ message: 'Email not found.' });
            return;
        }

        // Authorization check: Ensure the email belongs to the user
        const userImapAccounts = await databaseService.getImapAccountsByUserId(userId);
        const isAuthorized = userImapAccounts.some(account => account.account_mail === source.accountEmail);

        if (!isAuthorized) {
            res.status(403).json({ message: "You're not authorized to view this email." });
            return;
        }

        // Generate summary using Gemini AI
        const summary = await geminiService.summarizeEmail({
            subject: source.subject,
            body: source.body,
            fromAddress: source.fromAddress,
            toAddress: source.toAddress,
            emailDate: source.emailDate
        });

        res.json({ summary });
        return;
    } catch (error: any) {
        console.error('Error summarizing email:', error);
        if (error?.meta && error?.meta?.statusCode === 404) {
            res.status(404).json({ message: 'Email not found.' });
            return;
        }
        res.status(500).json({ message: 'Failed to summarize email.' });
        return;
    }
});

// Categorize emails (AI-powered)
router.post('/categorize', authMiddleware, async (req: Request, res: Response) => {
    const { emails } = req.body;
    if (!emails) {
        res.status(400).json({ message: 'Emails are required.' });
        return;
    }
    try {
        // const categories = await aiService.categorizeEmails(emails); // Uncomment if you have AI service
        // res.json({ categories });
        res.json({ categories: 'This is a placeholder for AI email categorization.' });
        return;
    } catch (error) {
        console.error('Error categorizing emails:', error);
        res.status(500).json({ message: 'Failed to categorize emails.' });
        return;
    }
});

// List emails for a user with pagination and optional filters (Elasticsearch)
router.get('/list', authMiddleware, async (req: Request, res: Response) => {
    const userId = req.user!.id;
    let userMail = req.user!.email; // Default to user's primary email
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const accountId = req.query.accountId as string | undefined;
    const folder = req.query.folder as string | undefined;
    const search = req.query.search as string | undefined;
    const cursor = req.query.cursor as string | undefined; // For infinite scroll


    if (accountId) {
        try {
            const account = await databaseService.getImapAccountById(parseInt(accountId, 10));
            if (!account || account.user_id !== userId) {
                res.status(403).json({ message: 'Forbidden: You do not have access to this account.' });
                return;
            }
            userMail = account.account_mail; // Use the account's email
        } catch (error) {
            console.error('Error fetching IMAP account:', error);
            res.status(500).json({ message: 'Failed to validate account.' });
            return;
        }
    }

    console.log("Called list : with ", userMail, page, limit, accountId, folder, search);



    try {
        // Compose the search query for Elasticsearch
        const esQuery: any = {
            bool: {
                must: [
                    { term: { "accountEmail.keyword": String(userMail) } }
                ],
                // filter: []
            }
        };

        // Add cursor-based filtering for infinite scroll
        if (cursor) {
            esQuery.bool.must.push({
                range: {
                    emailDate: {
                        lt: cursor // Get emails older than cursor
                    }
                }
            });
        }

        // if (accountId) esQuery.bool.filter.push({ term: { accountId } });
        // if (folder) esQuery.bool.filter.push({ term: { folder } });
        if (search) {
            esQuery.bool.must.push({
                multi_match: {
                    query: search,
                    fields: ['subject', 'body', 'fromAddress', 'toAddress', 'cc', 'bcc']
                }
            });
        }

        const from = cursor ? 0 : (page - 1) * limit; // Reset from for cursor-based pagination
        const results = await elasticsearchService.searchEmailsRaw({
            index: process.env.ELASTICSEARCH_INDEX,
            from,
            size: limit,
            body: {
                query: esQuery,
                sort: [
                    { emailDate: { order: "desc" } } // Sort by date descending for infinite scroll
                ]
            }
        });

        console.log("Got results from elasticsearch: ", results);

        const emails = results.hits.hits.map((hit: any) => ({ id: hit._id, ...hit._source }));
        const total = typeof results.hits.total === 'object' && results.hits.total !== null
            ? results.hits.total.value
            : (typeof results.hits.total === 'number' ? results.hits.total : 0);

        // Get the cursor for next page (last email's date)
        const nextCursor = emails.length > 0 ? emails[emails.length - 1].emailDate : null;
        const hasMore = emails.length === limit; // Has more if we got a full page

        res.json({
            emails,
            total,
            nextCursor,
            hasMore,
            page: cursor ? undefined : page // Only include page for traditional pagination
        });
        return;
    } catch (error) {
        console.error('Error listing emails:', error);
        res.status(500).json({ message: 'Failed to list emails.' });
        return;
    }
});

// Get email details by ID (Elasticsearch)
router.get('/preview/:id', authMiddleware, async (req: Request, res: Response) => {

    console.log("Called get email by id with params: ", req.params);

    const userId = req.user!.id;
    const emailId = req.params.id;
    if (!emailId) {
        res.status(400).json({ message: 'Email ID is required.' });
        return;
    }
    try {
        const result = await elasticsearchService.client.get({
            index: process.env.ELASTICSEARCH_INDEX!,
            id: emailId as string
        });

        const source = result._source as { accountEmail: string } | undefined;

        if (!result.found || !source) {
            res.status(404).json({ message: 'Email not found.' });
            return;
        }

        // Authorization check: Ensure the email belongs to the user.
        const userImapAccounts = await databaseService.getImapAccountsByUserId(userId);
        const isAuthorized = userImapAccounts.some(account => account.account_mail === source.accountEmail);

        if (!isAuthorized) {
            res.status(403).json({ message: "You're not authorized to view this email." });
            return;
        }

        res.json({ email: { id: result._id, ...source } });
        return;
    } catch (error: any) {
        if (error instanceof Error) {
            res.status(500).json({ message: error.message });
            return;
        }
        if (error?.meta && error?.meta?.statusCode === 404) {
            res.status(404).json({ message: 'Email not found.' });
            return;
        } else {
            console.error('Error fetching email details:', error);
            res.status(500).json({ message: 'Failed to fetch email details.' });
        }
        return;
    }
});

// Send email
router.post('/send', authMiddleware, async (req: Request, res: Response) => {
    const userId = req.user!.id;
    const { to, cc, bcc, subject, content, accountId } = req.body;

    if (!to || !subject || !content) {
        res.status(400).json({ message: 'To, subject, and content are required.' });
        return;
    }

    try {
        // Get the user's IMAP account to use for sending
        let senderAccount;
        if (accountId) {
            senderAccount = await databaseService.getImapAccountById(parseInt(accountId, 10));
            if (!senderAccount || senderAccount.user_id !== userId) {
                res.status(403).json({ message: 'Forbidden: You do not have access to this account.' });
                return;
            }
        } else {
            // Use the first available account
            const imapAccounts = await databaseService.getImapAccountsByUserId(userId);
            if (!imapAccounts || imapAccounts.length === 0) {
                res.status(404).json({ message: 'No email accounts found for this user.' });
                return;
            }
            senderAccount = imapAccounts[0];
        }

        if (!senderAccount) {
            res.status(404).json({ message: 'Could not determine a sender account.' });
            return;
        }

        // Decrypt the password
        const decryptedPassword = encryptionService.decrypt(senderAccount.account_pass);

        // Create email sender instance
        const emailSender = new EmailSender({
            host: senderAccount.imap_host.replace('imap.', 'smtp.'), // Convert IMAP to SMTP host
            port: 587, // Standard SMTP port
            secure: false, // Use STARTTLS
            user: senderAccount.account_mail,
            pass: decryptedPassword,
        });

        // Send the email
        await emailSender.sendMail({
            to,
            cc,
            bcc,
            subject,
            text: content,
            html: content.replace(/\n/g, '<br>'), // Simple HTML conversion
        });

        res.json({ 
            message: 'Email sent successfully.',
            from: senderAccount.account_mail 
        });
        return;
    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({ 
            message: 'Failed to send email.',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
        return;
    }
});

export default router;
