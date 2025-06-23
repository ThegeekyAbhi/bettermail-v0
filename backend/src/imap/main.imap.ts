import { loggerService } from "../services/loggerService";
import { connectAccount, FetchAllEmails, FetchSentEmails, type AccountType, listenForNewEmails } from "./functions.imap";
import { databaseService } from "../services/databaseService";
import type { NewImapAccount } from "../types";

const account: AccountType = {
    host: 'imap.gmail.com',
    port: 993,
    secure: true,
    auth: {
        user: 'deadtechz123@gmail.com',
        pass: 'bube qwtl njci newn'
    }
}
const account2: AccountType = {
    host: 'imap.gmail.com',
    port: 993,
    secure: true,
    auth: {
        user: 'theabhisharma1@gmail.com',
        pass: 'dmls lcre xpwd bcyi'
    }
}





const main = async () => {
    // Add accounts to DB
    console.log('Adding IMAP accounts to the database...');
    const account1: NewImapAccount = {
        user_id: 11,
        account_mail: 'deadtechz123@gmail.com',
        account_pass: 'bube qwtl njci newn',
        imap_host: 'imap.gmail.com',
        user_port: 993,
        tls: true,
    };

    const account2Data: NewImapAccount = {
        user_id: 11,
        account_mail: 'theabhisharma1@gmail.com',
        account_pass: 'dmls lcre xpwd bcyi',
        imap_host: 'imap.gmail.com',
        user_port: 993,
        tls: true,
    };

    try {
        await databaseService.createImapAccount(account1);
        console.log('✅ Account 1 created');
        await databaseService.createImapAccount(account2Data);
        console.log('✅ Account 2 created');
    } catch (error) {
        console.error('❌ Error adding accounts:', error);
    }

    // Function to start listening for one account
    // Initialize logger service first
    console.log('🚀 Initializing services...');
    loggerService.initialize();
    console.log('✅ Services initialized\n');

    const startListening = async (accountConfig: AccountType, userId: string) => {
        try {
            const client = connectAccount(accountConfig);
            await client.connect();
            console.log(`Connected to ${accountConfig.auth.user}`);
            await listenForNewEmails(client, accountConfig.auth.user, userId);
        } catch (err: unknown) {
            console.log(`Error occurred while connecting to ${accountConfig.auth.user}`);
            if (err instanceof Error) {
                console.log(err.message);
            }
        }
    };

    console.log('Starting IMAP listeners for multiple accounts...');
    await Promise.all([
        startListening(account, 'test-user-1'),
        startListening(account2, 'test-user-2')
    ]);
}

main();