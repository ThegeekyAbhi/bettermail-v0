import express, { urlencoded, type Request, type Response } from 'express'
import cors from 'cors';
import dotenv from 'dotenv'
import { getDb } from './src/db/dbConnection';
import userRouter from './src/routes/users.routes';
import imapRouter from './src/routes/imap.routes';

dotenv.config()

const app = express();
const PORT = process.env.PORT || 3000

app.use(cors({ origin: "*" }));
app.use(urlencoded({ extended: false }));
app.use(express.json());

app.use('/user', userRouter);
app.use('/imap', imapRouter);

app.get('/', (req: Request, res: Response) => {
    try {
        const db = getDb();
    } catch (error: unknown) {
        res.json({ message: "Database Connection Failed" })
    }
    res.json({ message: "Server is running!" });
})


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})