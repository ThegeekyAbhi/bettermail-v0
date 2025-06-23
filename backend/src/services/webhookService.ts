import axios from 'axios';
import dotenv from 'dotenv';
import { emailEventBus, EMAIL_EVENTS, type EmailEvent } from '../events/emailEventBus';

dotenv.config();

class WebhookService {
    private slackWebhookUrl: string;

    constructor() {
        this.slackWebhookUrl = process.env.SLACK_WEBHOOK_URL!;
        if (!this.slackWebhookUrl) {
            console.warn('⚠️ Slack Webhook URL not found. Slack notifications will be disabled.');
        }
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
        const fromAddress = email.from?.[0]?.address ?? 'Unknown';
        const message = `📧 New email processed!\n` +
            `Subject: ${email.subject}\n` +
            `From: ${fromAddress}\n` +
            `Account: ${email.accountEmail}`;

        await this.sendSlackNotification(message);
    }

    async sendSlackNotification(message: string): Promise<void> {
        if (!this.slackWebhookUrl) {
            console.error('❌ Cannot send Slack notification: Webhook URL is not configured.');
            return;
        }

        try {
            await axios.post(this.slackWebhookUrl, {
                text: message
            });
            console.log('🚀 Slack notification sent successfully.');
        } catch (error) {
            console.error('❌ Error sending Slack notification:', error);
        }
    }
}

export const webhookService = new WebhookService();
