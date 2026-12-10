import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { securityMiddleware } from './security.js';
import authRoutes from './routes/auth.js';
import { categoriesRouter, productsRouter } from './routes/catalog.js';
import orderRoutes from './routes/orders.js';
import { vendorsRouter, adminRouter } from './routes/vendorAdmin.js';

const app = new Hono();

app.use('/api/*', securityMiddleware);
app.use(
  '/api/*',
  cors({
    origin: (origin) => origin || '*',
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    credentials: true
  })
);

app.route('/api/auth', authRoutes);
app.route('/api/categories', categoriesRouter);
app.route('/api/products', productsRouter);
app.route('/api/orders', orderRoutes);
app.route('/api/vendors', vendorsRouter);
app.route('/api/admin', adminRouter);

app.get('/api/health', async (c) => {
  let dbConnected = false;
  try {
    await c.env.DB.prepare('SELECT 1 as ok').first();
    dbConnected = true;
  } catch {
    dbConnected = false;
  }
  return c.json({
    status: 'online',
    service: 'Sunnah Circle Multi-Vendor Marketplace API (Cloudflare Pages + D1)',
    brand: 'Sunnah Circle',
    database: dbConnected ? 'd1-connected' : 'd1-error',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

app.get('/uploads/*', async (c) => {
  if (!c.env.ASSETS) return c.text('Assets binding missing', 500);
  const res = await c.env.ASSETS.fetch(c.req.raw);
  const headers = new Headers(res.headers);
  headers.set('Access-Control-Allow-Origin', '*');
  headers.set('Cache-Control', 'public, max-age=86400');
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
});

app.all('*', async (c) => {
  if (!c.env.ASSETS) return c.text('Assets binding missing', 500);
  return c.env.ASSETS.fetch(c.req.raw);
});

app.onError((err, c) => {
  console.error('Pages worker error:', err);
  return c.json({ success: false, message: 'Internal server error.' }, 500);
});

export default app;
