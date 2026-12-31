import express from 'express';
import { cancelSubscription, createSubscription, getMySubscriptions, getSubscription, updateSubscription } from '../controllers/subscriptionController.js';
import { allowRole, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect, allowRole('customer')); // for every route below

router.post('/', createSubscription);
router.get('/my', getMySubscriptions); // must be above "/:id"
router.get('/:id', getSubscription);
router.put('/:id', updateSubscription);
router.patch('/:id/cancel', cancelSubscription);

export default router;
