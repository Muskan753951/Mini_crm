import express from 'express';
import {
  createLead,
  getAllLeads,
  getLeadById,
  updateLead,
  deleteLead,
  getRecentLeads,
} from '../controllers/leadController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// All routes require authentication protection
router.use(protect);

router.route('/')
  .post(createLead)
  .get(getAllLeads);

// Specific sub-routes must be defined BEFORE the parameterised /:id route
router.get('/recent', getRecentLeads);

router.route('/:id')
  .get(getLeadById)
  .put(updateLead)
  .delete(deleteLead);

export default router;
