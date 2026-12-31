import Subscription from '../models/Subscription.js';
import plans from '../utils/plans.js';

// Every search below includes "customer: req.user._id",
// so a customer can only see and change their own subscriptions.

export async function getMySubscriptions(req, res) {
  const subscriptions = await Subscription.find({ customer: req.user._id })
    .populate('driver', 'name phone') // replaces the driver's id with their name and phone
    .populate('vehicle')
    .sort({ createdAt: -1 }); // newest first
  res.json(subscriptions);
}

export async function getSubscription(req, res) {
  const subscription = await Subscription.findOne({ _id: req.params.id, customer: req.user._id });
  if (!subscription) return res.status(404).json({ message: 'Subscription not found.' });
  res.json(subscription);
}

export async function createSubscription(req, res) {
  const { pickupLocation, dropLocation, pickupTime, dropTime, startDate } = req.body;

  const plan = plans.find((item) => item.name === req.body.plan);
  if (!plan) return res.status(400).json({ message: 'Please choose a plan.' });

  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }); // like 2026-12-30
  if (!startDate || startDate < today) {
    return res.status(400).json({ message: 'Start date must be today or later.' });
  }

  const endDate = new Date(startDate);
  endDate.setDate(endDate.getDate() + plan.durationDays);

  const subscription = await Subscription.create({
    customer: req.user._id,
    plan: plan.name,
    amount: plan.price, // the price comes from the server, never from the browser
    pickupLocation,
    dropLocation,
    pickupTime,
    dropTime,
    startDate,
    endDate,
  });
  res.status(201).json(subscription);
}

export async function updateSubscription(req, res) {
  const subscription = await Subscription.findOne({ _id: req.params.id, customer: req.user._id });
  if (!subscription) return res.status(404).json({ message: 'Subscription not found.' });
  if (subscription.status === 'cancelled') {
    return res.status(400).json({ message: 'A cancelled subscription cannot be changed.' });
  }

  subscription.pickupLocation = req.body.pickupLocation;
  subscription.dropLocation = req.body.dropLocation;
  subscription.pickupTime = req.body.pickupTime;
  subscription.dropTime = req.body.dropTime;
  await subscription.save();
  res.json(subscription);
}

export async function cancelSubscription(req, res) {
  const subscription = await Subscription.findOne({ _id: req.params.id, customer: req.user._id });
  if (!subscription) return res.status(404).json({ message: 'Subscription not found.' });

  subscription.status = 'cancelled';
  await subscription.save();
  res.json(subscription);
}
