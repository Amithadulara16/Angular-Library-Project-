import { Router } from 'express';
import { addRecord, getProfitLossReport } from '../controllers/financeController';
import { adminAuth } from '../middleware/auth';

const router = Router();

// Admin ආරක්ෂාව සහිතයි
router.post('/add', adminAuth, addRecord);
router.get('/report', adminAuth, getProfitLossReport);

export default router;