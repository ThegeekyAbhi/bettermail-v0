import { z } from 'zod';

export const addImapAccountSchema = z.object({
    account_mail: z.string().email('A valid email for the IMAP account is required'),
    account_pass: z.string().min(1, 'The account password is required'),
    imap_host: z.string().min(1, 'The IMAP server host is required'),
    user_port: z.number().int().positive('A valid port number is required'),
    tls: z.boolean(),
});
