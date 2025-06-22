import express, { urlencoded, type Request, type Response } from 'express'
import cors from 'cors';
import dotenv from 'dotenv'
import { dbInstance, getDb } from './src/db/dbConnection';
import { elasticsearchService } from './src/services/elasticsearchService';
dotenv.config()

const app = express();
const PORT = process.env.PORT || 3000

elasticsearchService.initialize();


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


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})