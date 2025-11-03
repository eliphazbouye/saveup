import express from 'express'
import type { Express, Request, Response } from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import helmet from 'helmet'

dotenv.config();

const app: Express = express();

// Essential Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());

app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!')
});

export default app;``