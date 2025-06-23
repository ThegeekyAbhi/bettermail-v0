import { geminiService } from "./src/services/geminiService";
import type { EmailEvent } from "./src/events/emailEventBus";
// Example usage for testing the classification
const testEmail: EmailEvent = {
    accountEmail: 'abhi.sharma@example.com',
    subject: 'Meeting Confirmation',
    from: [{ address: 'scheduling@gov.in', name: 'Government Scheduling' }],
    to: [{ address: 'abhi.sharma@example.com', name: 'Abhi Sharma' }],
    messageId: `<${Date.now()}@scheduling.gov.in>`,
    date: new Date(),
    body: 'Hello Abhi, welcome to India. Your meeting is booked with the Prime Minister. Please find the details attached.',
    uid: 9876,
    flags: ['\\Seen'],
    receivedAt: new Date(),
};

geminiService.classifyEmail(testEmail).then(category => {
    console.log(`Test email classified as: ${category}`);
}).catch(error => {
    console.error('Error during test classification:', error);
});

// Test for generating replies
const emailContextForReplies = `
Context: The user is tired of such spam meetings and has replied rudely to similar emails in the past.
e.g:"Please stop sending such nonsense , i am a normal civilian and idk why i get such emails"
Subject: ${testEmail.subject}
From: ${testEmail.from.map(f => f.address).join(', ')}
Body: ${testEmail.body}
`;

geminiService.generateReplies(emailContextForReplies).then(replies => {
    console.log('✅ Generated Replies:', replies);
}).catch(error => {
    console.error('❌ Error generating replies:', error);
});
