
// Entry point for Express app
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();

// Security: parse JSON, enable CORS, set security headers
app.use(express.json());
app.use(cors({ origin: process.env.CORS_ORIGIN || '*', credentials: true }));
app.use(helmet());

import authRouter from './modules/auth';
import walletsRouter from './modules/wallets';
import { errorHandler } from './common/middlewares';

app.use('/api/auth', authRouter);
app.use('/api/wallets', walletsRouter);

// Global error handler (should be last)
app.use(errorHandler);

export default app;
