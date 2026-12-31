import express from 'express';
import { login, register, updateProfile } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/auth/register', register);
router.post('/auth/login', login);
router.put('/users/profile', protect, updateProfile);

export default router;
