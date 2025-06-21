import { connectAccount, FetchAllEmails, FetchSentEmails, type AccountType, listenForNewEmails } from "./functions.imap";

import { EventEmitter } from 'events';




const main = async () => {
    // Function to start listening for one account
    const startListening = async (accountConfig: AccountType) => {
        try {
            const client = connectAccount(accountConfig);
            await client.connect();
            console.log(`Connected to ${accountConfig.auth.user}`);
            await listenForNewEmails(client);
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