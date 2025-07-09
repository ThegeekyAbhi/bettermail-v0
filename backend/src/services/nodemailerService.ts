// EmailSender.ts
import nodemailer, { type Transporter } from 'nodemailer';

interface EmailConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
}

interface EmailDetails {
  to: string;
  cc?: string;
  bcc?: string;
  subject: string;
  text?: string;
  html?: string;
}

export class EmailSender {
  private transporter: Transporter;

  constructor(private config: EmailConfig) {
    this.transporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth: {
        user: config.user,
        pass: config.pass,
      },
    });
  }

  async sendMail(details: EmailDetails): Promise<void> {
    try {
      const info = await this.transporter.sendMail({
        from: `<${this.config.user}>`,
        to: details.to,
        cc: details.cc,
        bcc: details.bcc,
        subject: details.subject,
        text: details.text,
        html: details.html,
      });

      console.log('✅ Email sent:', info.messageId);
    } catch (error) {
      console.error('❌ Failed to send email:', error);
      throw error;
    }
  }
}

