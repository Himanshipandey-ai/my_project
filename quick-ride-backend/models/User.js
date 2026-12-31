import mongoose from 'mongoose';

// Customers, drivers and admins are all users. The role tells them apart.
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true },
    password: { type: String, required: true, select: false }, // select: false = left out of results
    role: { type: String, enum: ['customer', 'driver', 'admin'], default: 'customer' },

    // Only used for drivers
    availability: { type: String, enum: ['available', 'on-duty', 'unavailable'], default: 'available' },
    vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle' },
  },
  { timestamps: true } // adds createdAt and updatedAt
);

export default mongoose.model('User', userSchema);
