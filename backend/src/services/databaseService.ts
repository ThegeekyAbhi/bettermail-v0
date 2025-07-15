import { dbInstance } from '../db/dbConnection';
import { usersTable, imapAccounts, slackAccounts } from '../db/schema';
import { and, eq } from 'drizzle-orm';
import type { NewUser, User, NewImapAccount, ImapAccount } from '../types';
import { encryptionService } from './encryptionService';
import * as bcrypt from 'bcrypt';

class DatabaseService {
    private db;

    constructor() {
        this.db = dbInstance();
    }

    // ===================
    // USER OPERATIONS
    // ===================

    async createUser(newUser: NewUser): Promise<User> {
        let userToInsert = { ...newUser };
        // If password is provided, hash it (local signup)
        if (newUser.password) {
            const saltRounds = 10;
            userToInsert.password = await bcrypt.hash(newUser.password, saltRounds);
        } else {
            // For OAuth, allow password to be empty or a placeholder
            userToInsert.password = '';
        }
        const [user] = await this.db.insert(usersTable).values(userToInsert).returning() as User[];
        if (!user) {
            throw new Error("Failed to create user.");
        }
        return user;
    }

    async getUserByEmail(email: string): Promise<User | undefined> {
        const [user] = await this.db.select().from(usersTable).where(eq(usersTable.email, email));
        return user;
    }

    async getUserById(id: number): Promise<User | undefined> {
        const [user] = await this.db.select().from(usersTable).where(eq(usersTable.id, id));
        return user;
    }

    async getAllUserIds(): Promise<number[]> {
        const results = await this.db.select({ id: usersTable.id }).from(usersTable);
        return results.map(r => r.id);
    }

    async verifyPassword(email: string, plainTextPassword: string): Promise<boolean> {
        const user = await this.getUserByEmail(email);
        if (!user) {
            return false; // User not found
        }

        return await bcrypt.compare(plainTextPassword, user.password!);
    }

    async updateUser(id: number, updates: Partial<NewUser>): Promise<User | undefined> {
        // If password is present, hash it
        const updatesToApply = { ...updates };
        if (updates.password) {
            const saltRounds = 10;
            updatesToApply.password = await bcrypt.hash(updates.password, saltRounds);
        }
        const [user] = await this.db.update(usersTable).set(updatesToApply).where(eq(usersTable.id, id)).returning() as User[];
        return user;
    }

    // ===================
    // IMAP ACCOUNT OPERATIONS
    // ===================

    async createImapAccount(newAccount: NewImapAccount): Promise<ImapAccount> {
        if (!newAccount.account_pass) {
            throw new Error("Password is required to create an IMAP account.");
        }
        const encryptedPassword = encryptionService.encrypt(newAccount.account_pass);
        const accountToInsert = { ...newAccount, account_pass: encryptedPassword };

        const [account] = await this.db.insert(imapAccounts).values(accountToInsert).returning() as ImapAccount[];
        if (!account) {
            throw new Error("Failed to create IMAP account.");
        }
        // Decrypt password before returning
        account.account_pass = encryptionService.decrypt(account.account_pass);
        return account;
    }

    async getImapAccountsByUserId(userId: number): Promise<ImapAccount[]> {
        const accounts = await this.db.select().from(imapAccounts).where(eq(imapAccounts.user_id, userId));
        // Decrypt password for each account
        return accounts.map(acc => ({
            ...acc,
            account_pass: encryptionService.decrypt(acc.account_pass)
        }));
    }

    async getImapAccountById(id: number): Promise<ImapAccount | undefined> {
        const [account] = await this.db.select().from(imapAccounts).where(eq(imapAccounts.id, id));
        if (account) {
            // Decrypt password before returning
            account.account_pass = encryptionService.decrypt(account.account_pass);
        }
        return account;
    }

    async updateImapAccount(id: number, updates: Partial<NewImapAccount>): Promise<ImapAccount | undefined> {
        const updatesToApply = { ...updates };
        if (updates.account_pass) {
            updatesToApply.account_pass = encryptionService.encrypt(updates.account_pass);
        }

        const [account] = await this.db.update(imapAccounts).set(updatesToApply).where(eq(imapAccounts.id, id)).returning();

        if (account) {
            // Decrypt password before returning
            account.account_pass = encryptionService.decrypt(account.account_pass);
        }
        return account;
    }

    async deleteImapAccount(id: number): Promise<void> {
        await this.db.delete(imapAccounts).where(eq(imapAccounts.id, id));
    }

    // ===================
    // SLCAK OPERATIONS
    // ===================

    // Insert a new Slack account for a user
    async createSlackAccount(newAccount: {
        user_id: number;
        slack_team_id: string;
        slack_team_name: string;
        slack_bot_user_id: string;
        slack_user_id: string;
        slack_access_token: string;
    }): Promise<any> {
        const [account] = await this.db.insert(slackAccounts).values(newAccount).returning();
        if (!account) {
            throw new Error("Failed to create Slack account.");
        }
        return account;
    }

    // Update Slack account details for a user
    async updateSlackAccount(id: number, updates: Partial<{
        slack_team_id: string;
        slack_team_name: string;
        slack_bot_user_id: string;
        slack_access_token: string;
    }>): Promise<any> {
        const [account] = await this.db.update(slackAccounts).set(updates).where(eq(slackAccounts.user_id, id)).returning();
        return account;
    }

    // Delete a Slack account for a user
    async deleteSlackAccount(id: number): Promise<void> {
        await this.db.delete(slackAccounts).where(eq(slackAccounts.user_id, id));
    }

    // Get Slack account for a user by userId
    async getSlackAccountByUserId(userId: number): Promise<any | undefined> {
        const [account] = await this.db.select().from(slackAccounts).where(eq(slackAccounts.user_id, userId));
        return account;
    }

}

export const databaseService = new DatabaseService();


