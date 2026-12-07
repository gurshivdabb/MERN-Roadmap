/**
 * server.js
 * Main server file for CultureSwap backend
 * 
 * Author: Gurshiv Singh Dabb
 */

import express from 'express';
import connectDB from './db/connect.js';
import dotenv from 'dotenv';
import { errorHandler } from './middleware/errorHandler.js';
import { notFound } from './middleware/notFound.js';

import userRouter from './routes/userRoutes.js';
import experienceRouter from './routes/experienceRoutes.js';

dotenv.config();

const PORT = process.env.PORT || 3000;

// connect to MongoDB
connectDB();

// Middleware
const app = express();
app.use(express.json());

// Routes
app.use('/users', userRouter);
app.use('/experiences', experienceRouter);

app.get('/', (req, res) => res.send('Hello World!'));

// 404 handler
app.use(notFound);
// Error handler
app.use(errorHandler);

app.listen(PORT, () => console.log(`Server running on PORT ${PORT}`));
