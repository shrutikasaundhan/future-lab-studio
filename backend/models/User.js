import bcrypt from 'bcryptjs';
import { query } from '../config/db.js';

export async function findUserByEmail(email) {
  const res = await query('SELECT * FROM users WHERE email = $1 LIMIT 1', [
    String(email).trim().toLowerCase(),
  ]);
  return res.rows[0] || null;
}

export async function findUserById(id) {
  const res = await query(
    'SELECT id, full_name, email, provider, created_at FROM users WHERE id = $1 LIMIT 1',
    [Number(id)]
  );
  return res.rows[0] || null;
}

export async function createUser({ fullName, email, password, provider = 'email' }) {
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(String(password), salt);
  const res = await query(
    `INSERT INTO users (full_name, email, password_hash, provider)
     VALUES ($1, $2, $3, $4)
     RETURNING id, full_name, email, provider, created_at`,
    [String(fullName).trim(), String(email).trim().toLowerCase(), passwordHash, provider]
  );
  return res.rows[0];
}

export async function verifyUserPassword(candidatePassword, passwordHash) {
  return bcrypt.compare(String(candidatePassword), String(passwordHash));
}

export async function countUsers() {
  const res = await query('SELECT COUNT(*)::int AS count FROM users');
  return res.rows[0].count;
}
