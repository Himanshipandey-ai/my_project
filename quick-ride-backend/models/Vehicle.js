import mongoose from 'mongoose';

const vehicleSchema = new mongoose.Schema({
  vehicleNumber: { type: String, required: true, unique: true, uppercase: true, trim: true },
  model: { type: String, required: true },
  capacity: { type: Number, required: true, min: 1, max: 60 },
  status: { type: String, enum: ['available', 'assigned', 'maintenance'], default: 'available' },
});

export default mongoose.model('Vehicle', vehicleSchema);
