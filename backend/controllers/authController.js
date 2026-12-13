import {
  createUser,
  findUserByEmail,
  verifyUserPassword,
} from '../models/User.js';
import { generateToken } from '../middleware/authMiddleware.js';

function formatUser(user) {
  return {
    id: user.id,
    fullName: user.full_name,
    email: user.email,
    provider: user.provider,
    createdAt: user.created_at,
  };
}

export async function signUp(req, res) {
  try {
    const { fullName, email, password } = req.body || {};
    if (!fullName || !email || !password) {
      return res.status(400).json({ error: 'Full name, email, and password are required.' });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });
    }

    const existing = await findUserByEmail(email);
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const user = await createUser({
      fullName,
      email,
      password,
      provider: 'email',
    });

    const token = generateToken(user);
    return res.status(201).json({ token, user: formatUser(user) });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Sign up failed.' });
  }
}

export async function signIn(req, res) {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const user = await findUserByEmail(email);
    if (!user || !(await verifyUserPassword(password, user.password_hash))) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = generateToken(user);
    return res.json({ token, user: formatUser(user) });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Sign in failed.' });
  }
}

export function getMe(req, res) {
  return res.json({ user: formatUser(req.user) });
}
