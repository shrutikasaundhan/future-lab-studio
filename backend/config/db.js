import { neon } from '@neondatabase/serverless';
import bcrypt from 'bcryptjs';

let sqlClient = null;

export async function query(text, params = []) {
  if (!sqlClient) {
    throw new Error('Neon PostgreSQL client has not been initialized.');
  }
  const result = await sqlClient.query(text, params);
  if (Array.isArray(result)) {
    return { rows: result, rowCount: result.length };
  }
  return {
    rows: result?.rows || [],
    rowCount: result?.rowCount ?? (result?.rows?.length || 0),
  };
}

async function initSchema() {
  // Remove any non-user tables so Neon database only holds the users table
  await query('DROP TABLE IF EXISTS releases CASCADE');
  await query('DROP TABLE IF EXISTS inquiries CASCADE');
  await query('DROP TABLE IF EXISTS drive_config CASCADE');

  await query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      provider TEXT NOT NULL DEFAULT 'email',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
}

export async function seedDatabase() {
  const existing = await query('SELECT id FROM users WHERE email = $1', [
    'arjun@futurelabstudio.com',
  ]);

  if (!existing.rows[0]) {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash('futurelab123', salt);
    await query(
      `INSERT INTO users (full_name, email, password_hash, provider)
       VALUES ($1, $2, $3, $4)`,
      ['Arjun Mehta', 'arjun@futurelabstudio.com', hash, 'email']
    );
  }
}

export async function connectDB() {
  const connectionString = (process.env.DATABASE_URL || '').trim();
  if (!connectionString) {
    throw new Error(
      'DATABASE_URL is missing in backend/.env. Please add your Neon PostgreSQL connection string.'
    );
  }

  sqlClient = neon(connectionString);
  await query('SELECT 1');
  console.log('Neon PostgreSQL connected (users table only).');
  await initSchema();
  await seedDatabase();
}
