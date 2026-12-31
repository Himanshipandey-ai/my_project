// Adds an admin, a customer, a driver and two vehicles to an empty database.
// Run it once with: npm run seed
import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import User from './models/User.js';
import Vehicle from './models/Vehicle.js';

await connectDB();

if (await User.findOne({ role: 'admin' })) {
  console.log('The database already has an admin, so nothing was added.');
} else {
  const vehicles = await Vehicle.create([
    { vehicleNumber: 'KA01AB1234', model: 'Maruti Ertiga', capacity: 6, status: 'assigned' },
    { vehicleNumber: 'KA05CD5678', model: 'Toyota Innova', capacity: 7 },
  ]);

  const password = await bcrypt.hash('demo123', 10);
  await User.create([
    { name: 'Demo Admin', email: 'admin@quickride.test', phone: '9000000003', role: 'admin', password },
    { name: 'Demo Customer', email: 'customer@quickride.test', phone: '9000000001', role: 'customer', password },
    { name: 'Demo Driver', email: 'driver@quickride.test', phone: '9000000002', role: 'driver', password, vehicle: vehicles[0]._id },
  ]);
  console.log('Sample users and vehicles added. The password for all of them is demo123');
}

await mongoose.disconnect();
