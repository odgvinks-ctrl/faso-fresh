import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';

// Routes
import authRoutes from './routes/auth';
import userRoutes from './routes/users';
import productRoutes from './routes/products';
import orderRoutes from './routes/orders';
import paymentRoutes from './routes/payments';
import qrRoutes from './routes/qr';
import producerRoutes from './routes/producers';

// Middleware
import { errorHandler } from './middleware/errorHandler';

const app = express();

// Sécurité
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));

// Limite de requêtes (100 req/15min par IP)
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use(limiter);

// Parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Routes API
app.use('/api/auth',      authRoutes);
app.use('/api/users',     userRoutes);
app.use('/api/products',  productRoutes);
app.use('/api/orders',    orderRoutes);
app.use('/api/payments',  paymentRoutes);
app.use('/api/qr',        qrRoutes);
app.use('/api/producers', producerRoutes);

// Route de santé
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', app: 'FASO FRESH API', version: '1.0.0' });
});

// Gestion des erreurs
app.use(errorHandler);

export default app;
