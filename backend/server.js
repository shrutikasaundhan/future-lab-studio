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

app.use(cors());
app.use(express.json());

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
