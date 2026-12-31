import express from 'express';
import { getDriverProfile, getDriverSubscriptions } from '../controllers/driverController.js';
import { allowRole, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect, allowRole('driver'));

router.get('/me', getDriverProfile);
router.get('/me/subscriptions', getDriverSubscriptions);

export default router;
