import express from 'express';
import { getMyPayments, makePayment } from '../controllers/paymentController.js';
import { allowRole, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect, allowRole('customer'));

router.get('/my', getMyPayments);
router.post('/simulate', makePayment);

export default router;
