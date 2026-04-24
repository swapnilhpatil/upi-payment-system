import express, { Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import swaggerUI from 'swagger-ui-express';
import authRoutes from './routes/authRoutes';
import transactionRoutes from './routes/transactionRoutes';
import walletRoutes from './routes/walletRoutes';
import Logger from './utils/logger';
import errorHandler from './middleware/errorHandler';
import swaggerDocument from '../swagger-output.json';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// HTTP Request Logging
app.use(morgan(':method :url :status :res[content-length] - :response-time ms', {
  stream: {
    write: (message) => Logger.http(message.trim()),
  },
}));

// Swagger Documentation
app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerDocument));

// Root Endpoint
app.get('/', (req: Request, res: Response) => {
  Logger.info('Root endpoint hit');
  res.send('UPI Payment System backend is running!');
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/wallet', walletRoutes);

// Global Error Handler
app.use(errorHandler);

export default app;
