import { Router } from 'express';
import { borrowBook, returnBook } from '../controllers/borrowController';
import { userAuth } from '../middleware/userAuth';

const router = Router();

// ලොග් වුණු පරිශීලකයින්ට විතරයි මේවා කරන්න පුළුවන්
router.post('/borrow', userAuth, borrowBook);
router.post('/return', userAuth, returnBook);

export default router;