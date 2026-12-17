import express from 'express';
import cors    from 'cors';
import dotenv  from 'dotenv';
import authRoutes from './routes/auth';
import inquiryRoutes from './routes/inquiry';
import applicationRoutes from './routes/application';
import emergeRegistrationRoutes from './routes/emergeRegistration';
import { connectDB } from './config/db';

dotenv.config();

const app  = express();
const PORT = process.env.PORT ?? 5000;

// ── Connect MongoDB ───────────────────────────────────────────────────────────
connectDB().catch((err) => console.error('MongoDB init failed:', err));

// ── Middleware ────────────────────────────────────────────────────────────────
app.use((req, _res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

app.use(cors({
  origin: true,
  credentials: true,
}));

app.use(express.json());

// ── Health check ──────────────────────────────────────────────────────────────
app.get('/', (_req, res) => {
  res.json({ message: 'E-Cell Backend API is running' });
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/inquiries', inquiryRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/emerge-registrations', emergeRegistrationRoutes);

// ── Start ─────────────────────────────────────────────────────────────────────
if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`\n🚀  E-Cell Backend running on http://localhost:${PORT}`);
    console.log(`   Health: http://localhost:${PORT}/health\n`);
  });
}

export default app; 

