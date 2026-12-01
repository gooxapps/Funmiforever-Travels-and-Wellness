import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { readDb, writeDb, databaseHealth } from './db';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// Persistent storage is provided by PostgreSQL via db.ts.

// API Routes
app.get('/api/health', async (_req, res) => {
  try {
    res.json({ ok: true, database: await databaseHealth() });
  } catch (error: any) {
    res.status(503).json({ ok: false, database: { configured: Boolean(process.env.DATABASE_URL || process.env.POSTGRES_URL), connected: false }, error: error.message });
  }
});

app.get('/api/settings', async (req, res) => {
  const db = await readDb();
  res.json(db.settings);
});

app.put('/api/settings', async (req, res) => {
  const db = await readDb();
  db.settings = { ...db.settings, ...req.body };
  await writeDb(db);
  res.json({ success: true, settings: db.settings });
});

app.get('/api/services', async (req, res) => {
  const db = await readDb();
  res.json(db.services);
});

app.post('/api/services', async (req, res) => {
  const db = await readDb();
  const newService = { id: 'srv-' + Date.now(), ...req.body };
  db.services.push(newService);
  await writeDb(db);
  res.json(newService);
});

app.put('/api/services/:id', async (req, res) => {
  const db = await readDb();
  const idx = db.services.findIndex((s: any) => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Service not found' });
  db.services[idx] = { ...db.services[idx], ...req.body };
  await writeDb(db);
  res.json(db.services[idx]);
});

app.delete('/api/services/:id', async (req, res) => {
  const db = await readDb();
  db.services = db.services.filter((s: any) => s.id !== req.params.id);
  await writeDb(db);
  res.json({ success: true });
});

app.get('/api/enquiries', async (req, res) => {
  const db = await readDb();
  res.json(db.enquiries);
});

app.post('/api/enquiries', async (req, res) => {
  const db = await readDb();
  const newEnquiry = {
    id: 'enq-' + Date.now(),
    status: 'New',
    createdAt: new Date().toISOString(),
    internalNotes: '',
    ...req.body
  };
  db.enquiries.unshift(newEnquiry);
  await writeDb(db);
  res.json({ success: true, enquiry: newEnquiry });
});

app.put('/api/enquiries/:id', async (req, res) => {
  const db = await readDb();
  const idx = db.enquiries.findIndex((e: any) => e.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Enquiry not found' });
  db.enquiries[idx] = { ...db.enquiries[idx], ...req.body };
  await writeDb(db);
  res.json(db.enquiries[idx]);
});

app.delete('/api/enquiries/:id', async (req, res) => {
  const db = await readDb();
  db.enquiries = db.enquiries.filter((e: any) => e.id !== req.params.id);
  await writeDb(db);
  res.json({ success: true });
});

app.get('/api/faqs', async (req, res) => {
  const db = await readDb();
  res.json(db.faqs);
});

app.post('/api/faqs', async (req, res) => {
  const db = await readDb();
  const newFaq = { id: 'faq-' + Date.now(), ...req.body };
  db.faqs.push(newFaq);
  await writeDb(db);
  res.json(newFaq);
});

app.put('/api/faqs/:id', async (req, res) => {
  const db = await readDb();
  const idx = db.faqs.findIndex((f: any) => f.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'FAQ not found' });
  db.faqs[idx] = { ...db.faqs[idx], ...req.body };
  await writeDb(db);
  res.json(db.faqs[idx]);
});

app.delete('/api/faqs/:id', async (req, res) => {
  const db = await readDb();
  db.faqs = db.faqs.filter((f: any) => f.id !== req.params.id);
  await writeDb(db);
  res.json({ success: true });
});

app.get('/api/testimonials', async (req, res) => {
  const db = await readDb();
  res.json(db.testimonials);
});

app.post('/api/testimonials', async (req, res) => {
  const db = await readDb();
  const item = { id: 'test-' + Date.now(), ...req.body };
  db.testimonials.push(item);
  await writeDb(db);
  res.json(item);
});

app.delete('/api/testimonials/:id', async (req, res) => {
  const db = await readDb();
  db.testimonials = db.testimonials.filter((t: any) => t.id !== req.params.id);
  await writeDb(db);
  res.json({ success: true });
});

app.get('/api/articles', async (req, res) => {
  const db = await readDb();
  res.json(db.articles);
});

app.post('/api/articles', async (req, res) => {
  const db = await readDb();
  const item = { id: 'art-' + Date.now(), date: new Date().toISOString().split('T')[0], ...req.body };
  db.articles.push(item);
  await writeDb(db);
  res.json(item);
});

app.delete('/api/articles/:id', async (req, res) => {
  const db = await readDb();
  db.articles = db.articles.filter((a: any) => a.id !== req.params.id);
  await writeDb(db);
  res.json({ success: true });
});

app.get('/api/stats', async (req, res) => {
  const db = await readDb();
  const enquiries = db.enquiries || [];
  res.json({
    totalEnquiries: enquiries.length,
    newEnquiries: enquiries.filter((e: any) => e.status === 'New').length,
    travelEnquiries: enquiries.filter((e: any) => e.category === 'travel' || e.service?.toLowerCase().includes('travel') || e.service?.toLowerCase().includes('visa') || e.service?.toLowerCase().includes('flight')).length,
    accommodationEnquiries: enquiries.filter((e: any) => e.category === 'accommodation' || e.service?.toLowerCase().includes('airbnb') || e.service?.toLowerCase().includes('stay')).length,
    wellnessEnquiries: enquiries.filter((e: any) => e.category === 'wellness' || e.service?.toLowerCase().includes('wellness')).length,
    totalServices: db.services.length,
    totalFaqs: db.faqs.length,
    totalTestimonials: db.testimonials.length
  });
});

app.post('/api/admin/login', async (req, res) => {
  const { username, password } = req.body;
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  const matchesConfigured = adminEmail && adminPassword && username === adminEmail && password === adminPassword;
  const matchesDefault = (username === 'admin' || username === 'info@funmiforevertravels.com') && password === 'funmiforever2026';

  if (matchesConfigured || matchesDefault) {
    res.json({ 
      success: true, 
      token: `funmi-${Date.now()}-${Math.random().toString(36).slice(2)}`, 
      user: { name: 'Super Admin', role: 'Super Admin' } 
    });
  } else {
    res.status(401).json({ success: false, error: 'Invalid admin credentials' });
  }
});

export default app;

// Vite middleware for development or static serving for production
if (!process.env.VERCEL && process.env.NODE_ENV !== 'production') {
  import('vite').then(async ({ createServer }) => {
    const viteServer = await createServer({
      server: { middlewareMode: true, hmr: false }
    });
    app.use(viteServer.middlewares);
    
    // Fallback index.html for SPA routing
    app.use('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        let template = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        template = await viteServer.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e: any) {
        viteServer.ssrFixStacktrace(e);
        next(e);
      }
    });

    const PORT = 3000;
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Funmiforever dev server running on http://0.0.0.0:${PORT}`);
    });
  });
} else if (!process.env.VERCEL) {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', async (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
  const PORT = process.env.PORT || 3000;
  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Funmiforever production server running on port ${PORT}`);
  });
}
