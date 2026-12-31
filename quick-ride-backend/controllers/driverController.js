import Subscription from '../models/Subscription.js';

export async function getDriverProfile(req, res) {
  const driver = await req.user.populate('vehicle'); // replaces the vehicle's id with its details
  res.json(driver);
}

export async function getDriverSubscriptions(req, res) {
  const subscriptions = await Subscription.find({ driver: req.user._id, status: { $ne: 'cancelled' } }) // $ne = not equal
    .populate('customer', 'name phone')
    .populate('vehicle');
  res.json(subscriptions);
}
