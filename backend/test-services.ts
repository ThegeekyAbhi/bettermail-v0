import 'dotenv/config';
import { elasticsearchService } from './src/services/elasticsearchService';
import { databaseService } from './src/services/databaseService';
import { webhookService } from './src/services/webhookService';
import type { NewUser, NewImapAccount } from './src/types';
import type { EmailEvent } from './src/events/emailEventBus';

async function testServices() {
    try {
        // ===================
        // INITIALIZE SERVICES
        // ===================
        console.log('\n--- Initializing Services ---');
        elasticsearchService.initialize();
        console.log('All services initialized.');

        // ===================
        // DATABASE SERVICE
        // ===================
        console.log('\n--- Testing Database Service ---');

        // 1. Create a new user
        console.log('Creating user...');
        const newUser: NewUser = {
            name: 'Test User',
            email: `test-${Date.now()}@example.com`, // Use unique email for reruns
            password: 'a-very-secure-password',
        };
        const user = await databaseService.createUser(newUser);
        console.log('User created:', user);

        // 2. Verify user creation
        const fetchedUserById = await databaseService.getUserById(user.id);
        console.log('Fetched user by ID:', fetchedUserById);
        const fetchedUserByEmail = await databaseService.getUserByEmail(user.email);
        console.log('Fetched user by email:', fetchedUserByEmail);

        // 3. Verify password
        const isPasswordCorrect = await databaseService.verifyPassword(user.email, 'a-very-secure-password');
        console.log('Password verification (correct):', isPasswordCorrect);
        const isPasswordIncorrect = await databaseService.verifyPassword(user.email, 'wrong-password');
        console.log('Password verification (incorrect):', !isPasswordIncorrect);

        // 4. Create a new IMAP account for that user
        console.log('Creating IMAP account...');
        const newImapAccount: NewImapAccount = {
            user_id: user.id,
            account_mail: 'test@imap.com',
            account_pass: 'another-secure-password',
            imap_host: 'imap.example.com',
            user_port: 993,
            tls: true,
        };
        const imapAccount = await databaseService.createImapAccount(newImapAccount);
        console.log('IMAP account created:', imapAccount);

        // 5. Update IMAP account
        console.log('Updating IMAP account...');
        const updatedImapAccount = await databaseService.updateImapAccount(imapAccount.id, { imap_host: 'new.imap.host.com' });
        console.log('IMAP account updated:', updatedImapAccount);

        // 6. Delete IMAP account
        console.log('Deleting IMAP account...');
        await databaseService.deleteImapAccount(imapAccount.id);
        const deletedImapAccount = await databaseService.getImapAccountById(imapAccount.id);
        console.log('IMAP account deleted successfully:', !deletedImapAccount);

        // ===================
        // ELASTICSEARCH SERVICE
        // ===================
        console.log('\n--- Testing Elasticsearch Service ---');

        const testEmailEvent: EmailEvent = {
            accountEmail: user.email,
            subject: 'My First Test Email',
            from: [{ address: 'sender@example.com', name: 'Sender Name' }],
            to: [{ address: user.email, name: user.name }],
            messageId: `<${Date.now()}@sender.example.com>`,
            date: new Date(),
            body: '<h1>Hello World</h1><p>This is a test email to check Elasticsearch indexing.</p>',
            uid: 12345,
            flags: ['\\Seen'],
            receivedAt: new Date(),
        };

        const docId = await elasticsearchService.uploadOne(testEmailEvent);
        console.log(`Email indexed successfully with ID: ${docId}`);

        // Wait a moment for the document to be searchable
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Test 1: Search with a simple query string
        console.log('\n--- Test 1: Searching for "World" ---');
        const searchResults1 = await elasticsearchService.search('World');
        console.log('Search results for "World":', searchResults1);
        if (searchResults1.hits.length > 0 && searchResults1.hits.find(hit => hit.id === docId)) {
            console.log('✅ SUCCESS: Indexed email found in search results.');
        } else {
            console.error('❌ ERROR: Indexed email not found in search results for "World".');
        }

        // Test 2: Search with a filter
        console.log('\n--- Test 2: Searching with filter { emailType: "received" } ---');
        const searchResults2 = await elasticsearchService.search('', { filters: { emailType: 'received' } });
        console.log('Search results for filter:', searchResults2);
        if (searchResults2.hits.length > 0 && searchResults2.hits.find(hit => hit.id === docId)) {
            console.log('✅ SUCCESS: Indexed email found with filter.');
        } else {
            console.error('❌ ERROR: Indexed email not found with filter.');
        }

        // Test 3: Search with both query and filter
        console.log('\n--- Test 3: Searching for "Hello" with filter { fromAddress: "sender@example.com" } ---');
        const searchResults3 = await elasticsearchService.search('Hello', { filters: { fromAddress: 'sender@example.com' } });
        console.log('Search results for query and filter:', searchResults3);
        if (searchResults3.hits.length > 0 && searchResults3.hits.find(hit => hit.id === docId)) {
            console.log('✅ SUCCESS: Indexed email found with query and filter.');
        } else {
            console.error('❌ ERROR: Indexed email not found with query and filter.');
        }

        // Test 4: Search for something that does not exist
        console.log('\n--- Test 4: Searching for "NonExistentTerm" ---');
        const searchResults4 = await elasticsearchService.search('NonExistentTerm');
        console.log('Search results for non-existent term:', searchResults4);
        if (searchResults4.hits.length === 0) {
            console.log('✅ SUCCESS: No results returned for a non-existent term.');
        } else {
            console.error('❌ ERROR: Search returned results for a non-existent term.');
        }

        // ===================
        // WEBHOOK SERVICE
        // ===================
        console.log('\n--- Testing Webhook Service ---');
        await webhookService.sendSlackNotification('Service tests completed successfully!');
        console.log('Test Slack notification sent.');


    } catch (error) {
        console.error('Service tests failed:', error);
    }
}

testServices();
