import express, { urlencoded, type Request, type Response } from 'express'
import cors from 'cors';
import dotenv from 'dotenv'
import { getDb } from './src/db/dbConnection';
import userRouter from './src/routes/users.routes';
import imapRouter from './src/routes/imap.routes';
import emailRouter from './src/routes/email.routes';
import aiRouter from './src/routes/ai.routes';
import apiRouter from './src/routes/slack.routes';
import { serviceManager } from './src/services/serviceManager';
import authRouter from './src/routes/auth.routes'
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
dotenv.config();


const app = express();
const PORT = process.env.PORT || 3000
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    standardHeaders: true,
    legacyHeaders: false,
});



app.use(cors({
    origin: ["https://bettermail.tech", "http://localhost:5173"],
    // credentials: true
}));
app.use(urlencoded({ extended: false }));
app.use(express.json());
app.use(helmet());
app.use(limiter);


// First principle thinking : ()
// 1ms (google time : millions of dollars : )

app.use('/user', userRouter);
app.use('/imap', imapRouter);
app.use('/email', emailRouter);
app.use('/ai', aiRouter);
app.use('/api', apiRouter);
app.use('/auth', authRouter);

app.get('/', (req: Request, res: Response) => {
    try {
        const db = getDb();
    } catch (error: unknown) {
        res.json({ message: "Database Connection Failed" })
    }
    res.json({ message: "Server is running!" });
})

// Initialize all services before starting the server
const main = (async () => {
    await serviceManager.initialize();
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    main();
});

// main();

// module.exports = app;


