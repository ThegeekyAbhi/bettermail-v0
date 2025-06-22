import { createCipheriv, createDecipheriv, randomBytes, scryptSync } from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

const algorithm = 'aes-256-gcm';

class EncryptionService {
    private key: Buffer;

    constructor() {
        const encryptionKey = process.env.ENCRYPTION_KEY;
        if (!encryptionKey || encryptionKey.length < 32) {
            throw new Error('ENCRYPTION_KEY must be at least 32 characters long.');
        }
        // Use a key derivation function to make the key more robust
        this.key = scryptSync(encryptionKey, 'salt', 32) as Buffer;
    }

    encrypt(text: string): string {
        const iv = randomBytes(16);
        const cipher = createCipheriv(algorithm, this.key, iv);
        const encrypted = Buffer.concat([cipher.update(text), cipher.final()]);
        const authTag = cipher.getAuthTag();

        // Combine iv, authTag, and encrypted data for storage
        return `${iv.toString('hex')}:${authTag.toString('hex')}:${encrypted.toString('hex')}`;
    }

    decrypt(encryptedText: string): string {
        try {
            const [ivHex, authTagHex, encryptedHex] = encryptedText.split(':');
            if (!ivHex || !authTagHex || !encryptedHex) {
                throw new Error("Invalid encrypted text format.");
            }

            const iv = Buffer.from(ivHex, 'hex');
            const authTag = Buffer.from(authTagHex, 'hex');
            const encrypted = Buffer.from(encryptedHex, 'hex');

            const decipher = createDecipheriv(algorithm, this.key, iv);
            decipher.setAuthTag(authTag);

            const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);
            return decrypted.toString();
        } catch (error) {
            console.error("Decryption failed:", error);
            // Depending on the use case, you might want to return an empty string or re-throw
            throw new Error("Failed to decrypt data.");
        }
    }
}

export const encryptionService = new EncryptionService();
