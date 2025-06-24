import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware';
import { imapService } from '../services/imapService';
import { databaseService } from '../services/databaseService';
import { elasticsearchService } from '../services/elasticsearchService';
import { encryptionService } from '../services/encryptionService';
const router = Router();

// Sync emails for the authenticated user
router.post('/sync', authMiddleware, async (req, res) => {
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
router.post('/start-listener', authMiddleware, async (req, res) => {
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
router.post('/search', authMiddleware, async (req, res) => {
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
    } catch (error) {
        console.error('Error searching emails:', error);
        res.status(500).json({ message: 'Failed to search emails.' });
        return;
    }
});

// Summarize an email thread (AI-powered)
router.post('/summarize', authMiddleware, async (req, res) => {
    const { thread } = req.body;
    if (!thread) {
        res.status(400).json({ message: 'Thread is required.' });
        return;
    }
    try {
        // const summary = await aiService.summarizeThread(thread); // Uncomment if you have AI service
        // res.json({ summary });
        res.json({ summary: 'This is a placeholder for AI thread summary.' });
        return;
    } catch (error) {
        console.error('Error summarizing thread:', error);
        res.status(500).json({ message: 'Failed to summarize thread.' });
        return;
    }
});

// Categorize emails (AI-powered)
router.post('/categorize', authMiddleware, async (req, res) => {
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

/**@todo #  : send emails using nodemail  */
export default router;
