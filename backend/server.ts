import express, { urlencoded, type Request, type Response } from 'express'
import cors from 'cors';
import dotenv from 'dotenv'
import { getDb } from './src/db/dbConnection';
import { serviceManager } from './src/services/serviceManager';

dotenv.config()

const app = express();
const PORT = process.env.PORT || 3000

app.use(cors({ origin: "*" }));
app.use(urlencoded({ extended: false }));
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
    console.log("Hello world Abhi !");
    try {
        const db = getDb();
    } catch (error: unknown) {
        res.json({ message: "Database Connection Failed" })
    }
    res.json({ message: "Server is running!" });
})

const startServer = async () => {
    await serviceManager.initializeServices();

    // Start email sync for hardcoded user ID 11
    console.log('🔄 Starting email sync for user 11...');
    await serviceManager.syncUserEmails(11);

    // After syncing, start listening for new emails
    console.log('👂 Starting IMAP listeners for user 11...');
    await serviceManager.startImapListeners(11);

    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
        console.log('✅ Email processing pipeline is active');
    });
};

startServer();