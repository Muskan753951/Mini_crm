import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import leadRoutes from './routes/leadRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import activityRoutes from './routes/activityRoutes.js';

const app = express();

// Standard middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/leads', leadRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/activity', activityRoutes);

// Root test endpoint (not a business API, just status verification)
app.get('/', (req, res) => {
  res.json({ 
    status: 'success',
    message: 'SurfSync CRM Backend API is running successfully.',
    module: 1,
    timestamp: new Date()
  });
});

export default app;
