import express from 'express';
import cors from 'cors';
import userRoutes from './api/routes/userRoutes';
import authRoutes from './api/routes/authRoutes';
import companyRoutes from './api/routes/companyRoutes';
import accountRoutes from './api/routes/accountRoutes';
import inventoryRoutes from './api/routes/inventoryRoutes';
import invoiceRoutes from './api/routes/invoiceRoutes';
import partyRoutes from './api/routes/partyRoutes';
import settingsRoutes from './api/routes/settingsRoutes';
import { LoggingMiddleware } from './api/middlewares/LoggingMiddleware';
import { ErrorMiddleware } from './api/middlewares/ErrorMiddleware';

const app = express();

app.use(cors());
app.use(express.json());

// Logging middleware (optional - can be disabled in production)
if (process.env.NODE_ENV !== 'production') {
    app.use(LoggingMiddleware);
}

// Routes
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api', accountRoutes);
app.use('/api', inventoryRoutes);
app.use('/api', invoiceRoutes);
app.use('/api/parties', partyRoutes);
app.use('/api/settings', settingsRoutes);

// Error handling middleware (must be last)
app.use(ErrorMiddleware);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});