import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env';
import authRoutes from './routes/auth.routes';
import publicRoutes, { adminRouter } from './routes/recommendation.routes';
import { errorHandler } from './middleware/error.middleware';

const app = express();

app.use(helmet());

app.use(
  cors({
    origin:
      env.NODE_ENV === 'production'
        ? (origin, cb) => {
            if (
              !origin ||
              env.ALLOWED_ORIGINS.includes(origin) ||
              env.ALLOWED_ORIGINS.includes('*')
            ) {
              cb(null, true);
            } else {
              cb(new Error('CORS not allowed'));
            }
          }
        : '*',
    credentials: true,
  }),
);

app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    status: 'ok',
    environment: env.NODE_ENV,
  });
});

app.use('/api/auth', authRoutes);
app.use('/api', publicRoutes);
app.use('/api/admin', adminRouter);

app.use(errorHandler);

export default app;