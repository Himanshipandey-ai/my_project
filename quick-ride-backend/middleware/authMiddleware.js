import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Checks the login token and puts the logged-in user in req.user
export async function protect(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1]; // "Bearer <token>"

  let data;
  try {
    data = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ message: 'Please log in again.' });
  }

  req.user = await User.findById(data.id);
  if (!req.user) return res.status(401).json({ message: 'Please log in again.' });
  next();
}

// Use after protect. Example: allowRole('admin')
export function allowRole(role) {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res.status(403).json({ message: 'You are not allowed to do this.' });
    }
    next();
  };
}
