import axios from 'axios';
import { WebClient } from '@slack/web-api';
import dotenv from 'dotenv';
import { emailEventBus, EMAIL_EVENTS, type EmailEvent } from '../events/emailEventBus';
import { databaseService } from './databaseService';
import { encryptionService } from './encryptionService';

dotenv.config();

class WebhookService {
    private slackClient: WebClient;

    constructor() {
        // Slack Web API client (no token needed here, will use user's token)
        this.slackClient = new WebClient();
    }

    public async initialize(): Promise<void> {
        console.log('Initializing Webhook Service...');
        this.setupEventListeners();
        console.log('Webhook Service initialized.');
    }

    private setupEventListeners(): void {
        emailEventBus.on(EMAIL_EVENTS.EMAIL_INDEXED, this.handleEmailIndexed.bind(this));
    }

    private async handleEmailIndexed({ email }: { email: EmailEvent }): Promise<void> {
        // Extract fields from EmailEvent
        const fromAddresses = email.from?.map(f => f.address).join(', ') || 'Unknown';
        const fromNames = email.from?.map(f => f.name).filter(Boolean).join(', ') || '';
        const toAddresses = email.to?.map(t => t.address).join(', ') || 'Unknown';
        const toNames = email.to?.map(t => t.name).filter(Boolean).join(', ') || '';
        const dateStr = email.date ? email.date.toLocaleString() : '';
        const bodySnippet = email.body ? email.body.slice(0, 120) : '';

        // These fields are not present in EmailEvent, so use placeholders
        const classification = 'Unclassified';
        const priority = 'Normal';
        const tags = 'None';

        const messageBlocks = [
            {
                type: "header",
                text: {
                    type: "plain_text",
                    text: `📧 ${email.subject || 'No subject'}`,
                    emoji: true
                }
            },
            {
                type: "section",
                fields: [
                    {
                        type: "mrkdwn",
                        text: `*Type:* received` // EmailEvent does not have emailType
                    },
                    {
                        type: "mrkdwn",
                        text: `*Date:* ${dateStr}`
                    },
                    {
                        type: "mrkdwn",
                        text: `*From:* ${fromAddresses}${fromNames ? ` (${fromNames})` : ''}`
                    },
                    {
                        type: "mrkdwn",
                        text: `*To:* ${toAddresses}${toNames ? ` (${toNames})` : ''}`
                    },
                    {
                        type: "mrkdwn",
                        text: `*Account:* ${email.accountEmail}`
                    },
                    {
                        type: "mrkdwn",
                        text: `*Category:* ${classification}`
                    },
                    {
                        type: "mrkdwn",
                        text: `*Priority:* ${priority}`
                    },
                    {
                        type: "mrkdwn",
                        text: `*Tags:* ${tags}`
                    }
                ]
            },
            ...(bodySnippet ? [{
                type: "context",
                elements: [
                    {
                        type: "mrkdwn",
                        text: `_${bodySnippet}_`
                    }
                ]
            }] : [])
        ];

        await this.sendSlackNotification({
            text: `📧 ${email.subject || 'No subject'}\nFrom: ${fromAddresses}`,
            blocks: messageBlocks
        }, email.userId);
    }

    /**
     * Send a Slack notification using the user's Slack access token and bot user ID from DB
     * @param message Message object to send (text and optional blocks)
     * @param userId User ID to look up Slack account
     */
    async sendSlackNotification(
        message: { text: string; blocks?: any[] },
        userId: number
    ): Promise<void> {
        try {
            // Get user's Slack account from DB
            const slackAccount = await databaseService.getSlackAccountByUserId(userId);
            if (!slackAccount) {
                console.error('❌ Cannot send Slack notification: No Slack account found for user.');
                return;
            }
            // Decrypt access token
            const accessToken = encryptionService.decrypt(slackAccount.slack_access_token);
    
            // Create a Slack WebClient with user's token
            const client = new WebClient(accessToken);
    
            // DM the user who authorized the app
            const slackUserId = slackAccount.slack_user_id;
            let channelId: string | undefined;
            try {
                const imResult = await client.conversations.open({ users: slackUserId });
                channelId = imResult.channel?.id;
            } catch (err) {
                console.error('❌ Error opening DM channel:', err);
            }
    
            if (!channelId) {
                console.error('❌ No DM channel ID found to send message.');
                return;
            }
    
            await client.chat.postMessage({
                channel: channelId,
                text: message.text,
                blocks: message.blocks
            });
            console.log('🚀 Slack DM notification sent successfully.');
        } catch (error) {
            console.error('❌ Error sending Slack notification:', error);
        }
    }
}

export const webhookService = new WebhookService();
