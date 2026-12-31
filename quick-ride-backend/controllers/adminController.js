import bcrypt from 'bcryptjs';
import Payment from '../models/Payment.js';
import Subscription from '../models/Subscription.js';
import User from '../models/User.js';
import Vehicle from '../models/Vehicle.js';

// ---------- Lists ----------

export async function getAllSubscriptions(req, res) {
  const subscriptions = await Subscription.find()
    .populate('customer', 'name email')
    .populate('driver', 'name phone')
    .populate('vehicle')
    .sort({ createdAt: -1 });
  res.json(subscriptions);
}

export async function getAllPayments(req, res) {
  const payments = await Payment.find().populate('customer', 'name email').sort({ createdAt: -1 });
  res.json(payments);
}

export async function getAllUsers(req, res) {
  res.json(await User.find());
}

export async function getDrivers(req, res) {
  res.json(await User.find({ role: 'driver' }).populate('vehicle'));
}

export async function getVehicles(req, res) {
  res.json(await Vehicle.find());
}

// ---------- Assign a driver and vehicle ----------

export async function assignSubscription(req, res) {
  const subscription = await Subscription.findById(req.params.id);
  if (!subscription) return res.status(404).json({ message: 'Subscription not found.' });

  // An empty id means "not assigned"
  subscription.driver = req.body.driverId || null;
  subscription.vehicle = req.body.vehicleId || null;
  await subscription.save();
  res.json(subscription);
}

// ---------- Drivers ----------

export async function addDriver(req, res) {
  const { name, email, phone, availability, vehicleId } = req.body;
  const password = await bcrypt.hash(process.env.DRIVER_PASSWORD, 10);
  const driver = await User.create({
    name,
    email,
    phone,
    availability,
    vehicle: vehicleId || null,
    role: 'driver',
    password,
  });

  driver.password = undefined;
  res.status(201).json(driver);
}

export async function updateDriver(req, res) {
  const driver = await User.findOne({ _id: req.params.id, role: 'driver' });
  if (!driver) return res.status(404).json({ message: 'Driver not found.' });

  driver.name = req.body.name;
  driver.email = req.body.email;
  driver.phone = req.body.phone;
  driver.availability = req.body.availability;
  driver.vehicle = req.body.vehicleId || null;
  await driver.save();
  res.json(driver);
}

export async function deleteDriver(req, res) {
  const driver = await User.findOneAndDelete({ _id: req.params.id, role: 'driver' });
  if (!driver) return res.status(404).json({ message: 'Driver not found.' });

  // Their subscriptions go back to "not assigned"
  await Subscription.updateMany({ driver: driver._id }, { driver: null });
  res.json({ message: 'Driver deleted.' });
}

// ---------- Vehicles ----------

export async function addVehicle(req, res) {
  const { vehicleNumber, model, capacity, status } = req.body;
  const vehicle = await Vehicle.create({ vehicleNumber, model, capacity, status });
  res.status(201).json(vehicle);
}

export async function updateVehicle(req, res) {
  const vehicle = await Vehicle.findById(req.params.id);
  if (!vehicle) return res.status(404).json({ message: 'Vehicle not found.' });

  vehicle.vehicleNumber = req.body.vehicleNumber;
  vehicle.model = req.body.model;
  vehicle.capacity = req.body.capacity;
  vehicle.status = req.body.status;
  await vehicle.save();
  res.json(vehicle);
}

export async function deleteVehicle(req, res) {
  const vehicle = await Vehicle.findByIdAndDelete(req.params.id);
  if (!vehicle) return res.status(404).json({ message: 'Vehicle not found.' });

  // Drivers and subscriptions that used it go back to "not assigned"
  await User.updateMany({ vehicle: vehicle._id }, { vehicle: null });
  await Subscription.updateMany({ vehicle: vehicle._id }, { vehicle: null });
  res.json({ message: 'Vehicle deleted.' });
}
