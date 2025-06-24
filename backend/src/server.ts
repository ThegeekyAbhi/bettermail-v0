import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { serviceManager } from './services/serviceManager';
import { errorHandler } from './middlewares/errorHandler';
import { drizzle } from 'drizzle-orm/node-postgres';

const app = express();
const port = process.env.PORT || 3000;

// Database initialization
export const db = drizzle(process.env.DATABASE_URL!);

// Core Middleware
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    standardHeaders: true,
    legacyHeaders: false,
});
app.use(limiter);

// Placeholder for routes
app.get('/', (req, res) => {
    res.send('Email Management Backend is running!');
});

// Centralized Error Handler
app.use(errorHandler);

const startServer = async () => {
    try {
        // Initialize all services
        await serviceManager.initialize();
        console.log('All services initialized successfully.');

        // --- This is for testing the full flow ---
        // await serviceManager.syncUserEmails(11);
        // console.log('Initial email sync and processing complete for user 11.');
        // --- End of testing block ---

        // Start IMAP listeners for all users
        await serviceManager.startImapListeners();
        console.log('IMAP listeners started for all users.');

        app.listen(port, () => {
            console.log(`🚀 Server is running on http://localhost:${port}`);
        });

    } catch (error) {
        console.error("💥 Failed to start the server or initialize services:", error);
        process.exit(1);
    }
};

startServer();
