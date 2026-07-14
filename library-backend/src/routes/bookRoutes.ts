import { Router } from 'express';
import { addBook, getAllBooks, updateBook, deleteBook } from '../controllers/bookController';
import { adminAuth } from '../middleware/auth';

const router = Router();

// ඕනෑම කෙනෙකුට පොත් බලන්න පුළුවන් (Main Dashboard / User Dashboard වලට)
router.get('/', getAllBooks);

// Admin ට විතරක් පුළුවන් දේවල් (adminAuth හරහා ආරක්ෂා කර ඇත)
router.post('/add', adminAuth, addBook);
router.put('/update/:id', adminAuth, updateBook);
router.delete('/delete/:id', adminAuth, deleteBook);

export default router;