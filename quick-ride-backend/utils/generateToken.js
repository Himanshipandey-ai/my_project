import jwt from 'jsonwebtoken';

// The token proves who the user is. The frontend sends it with every request.
export default function generateToken(user) {
  return jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
}
