import jwt from 'jsonwebtoken';
import { findUserById } from '../models/User.js';

const getJwtSecret = () => process.env.JWT_SECRET || 'future-lab-studio-mern-secret-2026';

export function generateToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, fullName: user.full_name || user.fullName },
    getJwtSecret(),
    { expiresIn: '7d' }
  );
}

export async function protect(req, res, next) {
  try {
    const auth = req.headers.authorization || '';
    if (!auth.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Not authenticated.' });
    }
    const decoded = jwt.verify(auth.slice(7).trim(), getJwtSecret());
    const user = await findUserById(decoded.id);
    if (!user) {
      return res.status(401).json({ error: 'User not found.' });
    }
    req.user = user;
    return next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token.' });
  }
}
