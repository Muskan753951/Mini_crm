import express from 'express';
import { getDashboardStats, getWeeklyLeads } from '../controllers/dashboardController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Protected dashboard stats endpoints
router.get('/', protect, getDashboardStats);
router.get('/weekly-leads', protect, getWeeklyLeads);

export default router;
