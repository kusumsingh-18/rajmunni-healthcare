import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { appointmentRouter } from './server/routes/appointments.js';
import { galleryRouter } from './server/routes/gallery.js';
import { isSupabaseConfigured } from './server/supabase.js';
import {
  isEmailNotificationConfigured,
  isWhatsAppNotificationConfigured
} from './server/notifications.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = parseInt(process.env.PORT || '3000', 10);
const isProduction = process.env.NODE_ENV === 'production';

// Mount Clinic Gallery API Router (handles its own per-route payload limits)
app.use('/api/gallery', galleryRouter);

// Strict request size limiter to prevent payload attacks on standard endpoints
app.use(express.json({ limit: '10kb' }));

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'Rajmunni Healthcare API',
    time: new Date().toISOString(),
    databaseConfigured: isSupabaseConfigured(),
    emailNotificationsConfigured: isEmailNotificationConfigured(),
    whatsappNotificationsConfigured: isWhatsAppNotificationConfigured()
  });
});

// Mount Appointment API Router
app.use('/api/appointments', appointmentRouter);

// Frontend Integration: Vite middleware in dev, static files in production
async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Rajmunni Healthcare] Server running on http://0.0.0.0:${PORT} (${isProduction ? 'production' : 'development'})`);
  });
}

startServer().catch((err) => {
  console.error('[Rajmunni Healthcare] Fatal server startup error:', err);
  process.exit(1);
});
