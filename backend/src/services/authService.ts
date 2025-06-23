import { databaseService } from './databaseService';
import jwt from 'json-web-token';
import dotenv from 'dotenv';
import type { User } from '../types';

dotenv.config();

class AuthService {
    private readonly secret: string;
    private readonly algorithm = 'HS256';

    constructor() {
        this.secret = process.env.JWT_SECRET!;
        if (!this.secret) {
            throw new Error('JWT_SECRET is not defined in the environment variables.');
        }
    }

    createToken(user: User): Promise<string> {
        return new Promise((resolve, reject) => {
            const payload = {
                id: user.id,
                email: user.email,
                exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24) // 24-hour expiration
            };

            jwt.encode(this.secret, payload, this.algorithm, (err, token) => {
                if (err) {
                    console.error('Error encoding token:', err);
                    return reject(new Error('Failed to create token.'));
                }
                if (!token) {
                    return reject(new Error('Token creation resulted in an empty value.'));
                }
                resolve(token);
            });
        });
    }

    verifyToken(token: string): Promise<User | null> {
        return new Promise((resolve, reject) => {
            jwt.decode(this.secret, token, async (err, decoded: any) => {
                if (err) {
                    console.error('Error verifying token:', err);
                    return resolve(null); // On error, resolve with null
                }
                try {
                    if (decoded && decoded.id) {
                        const user = await databaseService.getUserById(decoded.id);
                        resolve(user || null);
                    } else {
                        resolve(null);
                    }
                } catch (dbError) {
                    console.error('Database error during token verification:', dbError);
                    reject(dbError);
                }
            });
        });
    }
}

export const authService = new AuthService();
