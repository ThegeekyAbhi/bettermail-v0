// import 'dotenv/config';
// import { pineconeService } from "./src/services/pineconeServices";
// import type { EmailEvent } from "./src/events/emailEventBus";
// import { geminiService } from './src/services/geminiService';

// const testEmails: EmailEvent[] = [
//     {
//         accountEmail: 'jane.doe@example.com',
//         subject: 'Exclusive Offer: Unbeatable Deals Inside!',
//         from: [{ address: 'newsletter@e-shop.com', name: 'E-Shop Weekly' }],
//         to: [{ address: 'jane.doe@example.com', name: 'Jane Doe' }],
//         messageId: `<1@e-shop.com>`,
//         date: new Date(),
//         body: `Hi Jane, don't miss out on our exclusive weekly deals! We've handpicked some items just for you. 50% off on all electronics. Free shipping on orders over $50.`,
//         uid: 1, flags: [], receivedAt: new Date(),
//     },
//     {
//         accountEmail: 'jane.doe@example.com',
//         subject: 'Your Next Project Update',
//         from: [{ address: 'project-manager@work.com', name: 'Project Manager' }],
//         to: [{ address: 'jane.doe@example.com', name: 'Jane Doe' }],
//         messageId: `<2@work.com>`,
//         date: new Date(),
//         body: `Hi Jane, please provide an update on the Q3 project deliverables by end of day. The client is expecting a demo next week.`,
//         uid: 2, flags: [], receivedAt: new Date(),
//     },
//     {
//         accountEmail: 'jane.doe@example.com',
//         subject: 'Flash Sale: 40% off Laptops and Gadgets',
//         from: [{ address: 'deals@tech-world.com', name: 'Tech World Deals' }],
//         to: [{ address: 'jane.doe@example.com', name: 'Jane Doe' }],
//         messageId: `<3@tech-world.com>`,
//         date: new Date(),
//         body: `Act fast! For the next 24 hours, get 40% off all laptops, headphones, and other electronic gadgets. This is our biggest electronics sale of the year!`,
//         uid: 3, flags: [], receivedAt: new Date(),
//     },
//     {
//         accountEmail: 'jane.doe@example.com',
//         subject: 'Re: Meeting Rescheduled',
//         from: [{ address: 'team-lead@work.com', name: 'Team Lead' }],
//         to: [{ address: 'jane.doe@example.com', name: 'Jane Doe' }],
//         messageId: `<4@work.com>`,
//         date: new Date(),
//         body: `The team meeting has been moved to 3 PM tomorrow. Please confirm your availability.`,
//         uid: 4, flags: [], receivedAt: new Date(),
//     },
//     {
//         accountEmail: 'jane.doe@example.com',
//         subject: 'Last Chance: 25% Off Everything!',
//         from: [{ address: 'noreply@fashion-now.com', name: 'Fashion Now' }],
//         to: [{ address: 'jane.doe@example.com', name: 'Jane Doe' }],
//         messageId: `<5@fashion-now.com>`,
//         date: new Date(),
//         body: `Hi Jane, your favorite styles are waiting. Use code SAVE25 for 25% off your entire order. Don't miss out on these savings!`,
//         uid: 5, flags: [], receivedAt: new Date(),
//     },
// ];


// // --- Test for Pinecone Service ---
// async function testPinecone() {
//     try {
//         console.log('\n--- Testing Pinecone Service ---');
//         await pineconeService.initialize();

//         const testUserId = 'user-jane-doe';

//         // // 1. Upsert all test emails
//         // console.log('Upserting test emails...');
//         // for (const email of testEmails) {
//         //     await pineconeService.upsertEmailEmbedding(email, testUserId);
//         // }
//         // console.log('All test emails upserted.');

//         // 2. Query for similar emails
//         const query = 'Looking for discounts on new electronics and gadgets';
//         console.log(`\nQuerying for emails similar to: "${query}"`);
//         const similarEmails = await pineconeService.querySimilarEmails(query, testUserId, 3);

//         console.log('\n✅ Pinecone Query Results:');
//         console.log(JSON.stringify(similarEmails, null, 2));

//         // --- Step 3: Construct Context Directly from Pinecone Results ---
//         console.log('\n--- Constructing Context Directly from Pinecone Results ---');
//         const contextForGemini = similarEmails
//             .map(match => {
//                 const subject = match.metadata?.subject || '[No Subject]';
//                 const body = match.metadata?.body || '[No Body]';
//                 return `Subject: ${subject}\nBody: ${body}`;
//             })
//             .join('\n\n---\n\n');

//         console.log('\n✅ Context to be sent to Gemini:');
//         console.log(await geminiService.generateReplies(contextForGemini));




//         console.log('\n--- Analysis --- ');
//         if (similarEmails.length > 0) {
//             const topResultId = similarEmails[0].id;
//             const expectedIds = ['<3@tech-world.com>', '<1@e-shop.com>'];
//             console.log(`Top result ID: ${topResultId}`);
//             if (expectedIds.includes(topResultId)) {
//                 console.log('✅ Test Passed: The top result is one of the expected electronics deal emails.');
//             } else {
//                 console.error(`❌ Test Failed: The top result was ${topResultId}, which was not expected.`);
//             }
//         } else {
//             console.error('❌ Test Failed: No results returned from the query.');
//         }

//     } catch (error) {
//         console.error('❌ Error during Pinecone service test:', error);
//     }
// }

// testPinecone();
