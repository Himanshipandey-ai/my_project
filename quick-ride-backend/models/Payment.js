import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema(
  {
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    subscription: { type: mongoose.Schema.Types.ObjectId, ref: 'Subscription', required: true },
    transactionRef: { type: String, required: true },
    plan: { type: String, required: true },
    amount: { type: Number, required: true },
    method: { type: String, required: true },
    status: { type: String, enum: ['success', 'failed'], required: true },
    failureReason: String,
  },
  { timestamps: true }
);

export default mongoose.model('Payment', paymentSchema);
