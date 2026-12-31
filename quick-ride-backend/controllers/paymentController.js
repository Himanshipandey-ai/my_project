import Payment from '../models/Payment.js';
import Subscription from '../models/Subscription.js';

const paymentMethods = ['UPI (Simulated)', 'Card (Simulated)', 'Net Banking (Simulated)'];

export async function getMyPayments(req, res) {
  const payments = await Payment.find({ customer: req.user._id }).sort({ createdAt: -1 });
  res.json(payments);
}

// A pretend payment. No real money is used. status is "success" or "failed".
export async function makePayment(req, res) {
  const { subscriptionId, method, status } = req.body;

  if (!paymentMethods.includes(method) || !['success', 'failed'].includes(status)) {
    return res.status(400).json({ message: 'Invalid payment details.' });
  }

  let changes = { paymentStatus: 'failed' };
  if (status === 'success') changes = { paymentStatus: 'paid', status: 'active' };

  // Only a pending subscription can be paid for, so nobody can pay twice
  const subscription = await Subscription.findOneAndUpdate(
    { _id: subscriptionId, customer: req.user._id, status: 'pending' },
    changes
  );
  if (!subscription) {
    return res.status(400).json({ message: 'This subscription is already paid, cancelled or does not exist.' });
  }

  const payment = await Payment.create({
    customer: req.user._id,
    subscription: subscription._id,
    transactionRef: `TXN-${Date.now()}`,
    plan: subscription.plan,
    amount: subscription.amount,
    method,
    status,
    failureReason: status === 'failed' ? 'Payment declined (simulated).' : undefined,
  });
  res.status(201).json(payment);
}
