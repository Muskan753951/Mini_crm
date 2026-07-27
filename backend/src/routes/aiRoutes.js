import express from 'express';
import { generateFollowUp } from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Protected AI endpoint
router.post('/followup', protect, generateFollowUp);

export default router;
