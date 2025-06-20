import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

let db: ReturnType<typeof drizzle> | null = null;

export const getDb = () => {
    if (!db) {
        if (!process.env.DATABASE_URL) {
            throw new Error('DATABASE_URL environment variable is not set');
        }

        const pool = new Pool({
            connectionString: process.env.DATABASE_URL,
        });

        db = drizzle(pool);
    }

    return db;
};

// Optional: Export direct instance for cases where you're sure the connection is established
export const dbInstance = () => getDb();
