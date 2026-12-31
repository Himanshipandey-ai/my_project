import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

export async function register(req, res) {
  const { name, email, phone, password, role } = req.body;

  // Nobody can register as an admin. The admin is created by seed.js.
  if (role !== 'customer' && role !== 'driver') {
    return res.status(400).json({ message: 'Please choose customer or driver.' });
  }
  if (!password || password.length < 6) {
    return res.status(400).json({ message: 'Password must have at least 6 characters.' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, phone, role, password: hashedPassword });

  user.password = undefined; // never send the password back
  res.status(201).json({ token: generateToken(user), user });
}

export async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Please enter your email and password.' });
  }

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  user.password = undefined;
  res.json({ token: generateToken(user), user });
}

export async function updateProfile(req, res) {
  req.user.name = req.body.name;
  req.user.phone = req.body.phone;
  await req.user.save();
  res.json(req.user);
}
