import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB, query } from './config/db.js';
import { countUsers } from './models/User.js';
import { listReleasesForUser } from './models/Release.js';
import { writeExcelWorkbook } from './services/distributionVault.js';
import authRoutes from './routes/authRoutes.js';
import releaseRoutes from './routes/releaseRoutes.js';

const app = express();
const PORT = Number(process.env.PORT) || 5000;

const ALLOWED_ORIGINS = [
  'https://www.futurelabstudio.com',
  'https://futurelabstudio.com',
  'https://futurelabstudio.netlify.app',
  'http://localhost:5173',
  'http://localhost:5174',
  ...(process.env.FRONTEND_URL
    ? process.env.FRONTEND_URL.split(',').map((u) => u.trim()).filter(Boolean)
    : []),
];

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || ALLOWED_ORIGINS.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
  })
);
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ ok: true, service: 'future-lab-studio-api' });
});

app.get('/api/health', async (_req, res) => {
  try {
    await query('SELECT 1');
    const [usersCount, tablesRes] = await Promise.all([
      countUsers(),
      query(
        "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' ORDER BY table_name"
      ),
    ]);
    return res.json({
      ok: true,
      service: 'future-lab-studio-api',
      database: 'neon-postgresql',
      tables: tablesRes.rows.map((r) => r.table_name),
      usersCount,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      database: 'disconnected',
      error: err.message,
    });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/releases', releaseRoutes);

connectDB()
  .then(async () => {
    const initialReleases = await listReleasesForUser(null);
    writeExcelWorkbook(initialReleases);
    app.listen(PORT, () => {
      console.log(`Future Lab Studio API (Neon users DB) running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Neon PostgreSQL connection error:', err.message);
    process.exit(1);
  });
