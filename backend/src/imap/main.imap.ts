import { loggerService } from "../services/loggerService";
import { connectAccount, FetchAllEmails, FetchSentEmails, type AccountType, listenForNewEmails } from "./functions.imap";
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
    // Function to start listening for one account
    // Initialize logger service first
    console.log('🚀 Initializing services...');
    loggerService.initialize();
    console.log('✅ Services initialized\n');

    const startListening = async (accountConfig: AccountType) => {
        try {
            const client = connectAccount(accountConfig);
            await client.connect();
            console.log(`Connected to ${accountConfig.auth.user}`);
            await listenForNewEmails(client, accountConfig.auth.user);
        } catch (err: unknown) {
            console.log(`Error occurred while connecting to ${accountConfig.auth.user}`);
            if (err instanceof Error) {
                console.log(err.message);
            }
        }
    };

    console.log('Starting IMAP listeners for multiple accounts...');
    await Promise.all([
        startListening(account),
        startListening(account2)
    ]);
}

main();