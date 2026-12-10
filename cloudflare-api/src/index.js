import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { securityMiddleware } from './security.js';
import authRoutes from './routes/auth.js';
import { categoriesRouter, productsRouter } from './routes/catalog.js';
import orderRoutes from './routes/orders.js';
import { vendorsRouter, adminRouter } from './routes/vendorAdmin.js';

const app = new Hono();

app.use('*', securityMiddleware);
app.use(
  '*',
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
    service: 'Sunnah Circle Multi-Vendor Marketplace API (Cloudflare Workers + D1)',
    brand: 'Sunnah Circle',
    database: dbConnected ? 'd1-connected' : 'd1-error',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

app.get('/', (c) => {
  return c.html(`
    <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 620px; margin: 40px auto; padding: 30px; border: 1px solid #d1fae5; border-radius: 16px; background: #f0fdf4; text-align: center;">
      <h1 style="color: #047857; margin-bottom: 8px;">Sunnah Circle Multi-Vendor API</h1>
      <p style="color: #334155; font-size: 15px;">Edge REST API running on Cloudflare Workers &amp; D1 Database.</p>
      <div style="display: inline-block; padding: 8px 16px; background: #dcfce7; color: #15803d; border-radius: 9999px; font-weight: 700; font-size: 14px; margin-top: 12px;">
        Status: Operational (D1 Edge Runtime)
      </div>
      <p style="margin-top: 24px;"><a href="/api/health" style="color: #059669; text-decoration: none; font-weight: 600;">View Health Status &rarr;</a></p>
    </div>
  `);
});

app.get('/uploads/*', async (c) => {
  if (!c.env.ASSETS) return c.text('Assets binding missing', 500);
  const res = await c.env.ASSETS.fetch(c.req.raw);
  const headers = new Headers(res.headers);
  headers.set('Access-Control-Allow-Origin', '*');
  headers.set('Cache-Control', 'public, max-age=86400');
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
});

app.onError((err, c) => {
  console.error('Worker error:', err);
  return c.json({ success: false, message: 'Internal server error.' }, 500);
});

export default app;
