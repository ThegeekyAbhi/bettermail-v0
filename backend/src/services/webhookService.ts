import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

class WebhookService {
    private slackWebhookUrl: string;

    constructor() {
        this.slackWebhookUrl = process.env.SLACK_WEBHOOK_URL!;
        if (!this.slackWebhookUrl) {
            console.warn('⚠️ Slack Webhook URL not found. Slack notifications will be disabled.');
        }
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
