import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { config } from './config/env';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import policyRoutes from './routes/policyRoutes';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: config.frontendOrigin,
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
  })
);
app.use(express.json({ limit: '250kb' }));

app.use('/api', policyRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
