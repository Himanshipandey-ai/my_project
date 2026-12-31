import express from 'express';
import {
  addDriver,
  addVehicle,
  assignSubscription,
  deleteDriver,
  deleteVehicle,
  getAllPayments,
  getAllSubscriptions,
  getAllUsers,
  getDrivers,
  getVehicles,
  updateDriver,
  updateVehicle,
} from '../controllers/adminController.js';
import { allowRole, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect, allowRole('admin'));

router.get('/subscriptions', getAllSubscriptions);
router.put('/subscriptions/:id/assign', assignSubscription);
router.get('/payments', getAllPayments);
router.get('/users', getAllUsers);

router.get('/drivers', getDrivers);
router.post('/drivers', addDriver);
router.put('/drivers/:id', updateDriver);
router.delete('/drivers/:id', deleteDriver);

router.get('/vehicles', getVehicles);
router.post('/vehicles', addVehicle);
router.put('/vehicles/:id', updateVehicle);
router.delete('/vehicles/:id', deleteVehicle);

export default router;
