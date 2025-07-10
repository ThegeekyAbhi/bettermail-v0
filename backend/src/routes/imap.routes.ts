import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { addImapAccountSchema } from '../ValidationSchema/imap.validation.js';
import { imapService } from '../services/imapService.js';
import { databaseService } from '../services/databaseService.js';
import { encryptionService } from '../services/encryptionService.js';

const router = Router();

// Get all IMAP accounts for a user
router.get('/accounts', authMiddleware, async (req, res) => {
    try {
        const userId = req.user!.id;
        const accounts = await databaseService.getImapAccountsByUserId(userId);

        // Remove sensitive information before sending to client
        const safeAccounts = accounts.map(account => {
            const { account_pass, ...accountWithoutPass } = account;
            return accountWithoutPass;
        });

        res.json(safeAccounts);
    } catch (error) {
        console.error('Error fetching IMAP accounts:', error);
        res.status(500).json({ message: 'Failed to fetch IMAP accounts.' });
    }
});

// Add IMAP account
router.post('/add', authMiddleware, async (req, res) => {
    const validationResult = addImapAccountSchema.safeParse(req.body);
    if (!validationResult.success) {
        res.status(400).json({ errors: validationResult.error.flatten() });
        return;
    }
    const { imap_host, user_port, tls, account_mail, account_pass } = validationResult.data;
    const userId = req.user!.id;

    // Check if user already has an IMAP account
    const existingAccount = await databaseService.getImapAccountById(userId);
    if (existingAccount) {
        res.status(409).json({ message: 'User already has an IMAP account.' });
        return;
    }

    // Test IMAP connection before saving
    const connectionSuccessful = await imapService.testConnection({ imap_host, user_port, tls, account_mail, account_pass });
    if (!connectionSuccessful) {
        res.status(400).json({ message: 'IMAP connection failed. Please check your credentials.' });
        return;
    }

    try {
        const encryptedPassword = encryptionService.encrypt(account_pass);
        const newAccount = await databaseService.createImapAccount({
            user_id: userId,
            imap_host,
            user_port,
            tls,
            account_mail,
            account_pass: encryptedPassword,
        });

        const { account_pass: _, ...accountWithoutPass } = newAccount;
        res.status(201).json({ msg: "Imap Account Added succesfully for the user", account: accountWithoutPass });
    } catch (error: any) {
        // Handle unique constraint violation (Postgres error code 23505)
        if (error.code === '23505') {
            res.status(409).json({ message: 'User already has an IMAP account.' });
            return;
        }
        console.error('Error adding IMAP account:', error);
        res.status(500).json({ message: 'Failed to add IMAP account.' });
    }
});

// Update IMAP account
router.put('/:id', authMiddleware, async (req, res) => {
    const validationResult = addImapAccountSchema.safeParse(req.body);
    if (!validationResult.success) {
        res.status(400).json({ errors: validationResult.error.flatten() });
        return;
    }
    const { imap_host, user_port, tls, account_mail, account_pass } = validationResult.data;
    const { id } = req.params;
    const userId = req.user!.id;

    try {
        const existingAccount = await databaseService.getImapAccountById(Number(id));
        if (!existingAccount) {
            res.status(404).json({ message: 'IMAP account not found.' });
            return;
        }
        if (existingAccount.user_id !== userId) {
            res.status(403).json({ message: 'You are not authorized to update this account.' });
            return;
        }

        // Test IMAP connection before updating
        const connectionSuccessful = await imapService.testConnection({ imap_host, user_port, tls, account_mail, account_pass });
        if (!connectionSuccessful) {
            res.status(400).json({ message: 'IMAP connection failed. Please check your credentials.' });
            return;
        }

        const updatedAccount = await databaseService.updateImapAccount(Number(id), {
            imap_host,
            user_port,
            tls,
            account_mail,
            account_pass,
        });
        res.json(updatedAccount);
    } catch (error) {
        console.error('Error updating IMAP account:', error);
        res.status(500).json({ message: 'Failed to update IMAP account.' });
    }
});

// Delete IMAP account
router.delete('/:id', authMiddleware, async (req, res) => {
    const { id } = req.params;
    const userId = req.user!.id;

    try {
        const existingAccount = await databaseService.getImapAccountById(Number(id));
        if (!existingAccount) {
            res.status(404).json({ message: 'IMAP account not found.' });
            return;
        }
        if (existingAccount.user_id !== userId) {
            res.status(403).json({ message: 'You are not authorized to delete this account.' });
            return;
        }
        await databaseService.deleteImapAccount(Number(id));
        res.status(204).send();
    } catch (error) {
        console.error('Error deleting IMAP account:', error);
        res.status(500).json({ message: 'Failed to delete IMAP account.' });
    }
});

export default router;
