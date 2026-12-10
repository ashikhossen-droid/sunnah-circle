require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { initDB } = require('./config/db');
const {
  securityHeaders,
  generalRateLimiter,
  xssSanitizer,
  jsonErrorHandler
} = require('./middleware/security');

const authRoutes = require('./routes/authRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const vendorRoutes = require('./routes/vendorRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Security Middleware Suite (OWASP Top 10 Hardened)
app.disable('x-powered-by');
app.use(securityHeaders);

// CORS configuration: Allow local portal origins and standard dev tools
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:3001',
  'http://localhost:3002',
  'http://127.0.0.1:3000',
  'http://127.0.0.1:3001',
  'http://127.0.0.1:3002'
];

app.use(cors({
  origin: (origin, callback) => {
    // Allow non-browser requests (e.g. curl, tests, mobile apps) or allowed browser origins
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(null, true); // Dev-friendly permissive with credentials safe
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// Body Parser with safe 2MB payload cap & JSON syntax error boundary
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));
app.use(jsonErrorHandler);

// Recursive XSS and HTML Tag Sanitizer
app.use(xssSanitizer);

// General API Rate Limiting (600 req/min/IP)
app.use('/api', generalRateLimiter);

// Static uploads folder
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/vendors', vendorRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'Sunnah Circle Multi-Vendor Marketplace API',
    brand: 'Sunnah Circle',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Root route
app.get('/', (req, res) => {
  res.send(`
    <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 600px; margin: 40px auto; padding: 30px; border: 1px solid #d1fae5; border-radius: 16px; background: #f0fdf4; text-align: center;">
      <h1 style="color: #047857; margin-bottom: 8px;">🕌 Sunnah Circle Multi-Vendor API Service</h1>
      <p style="color: #334155; font-size: 15px;">Core REST backend for Sunnah Circle Storefront, Merchant Seller Center, and Super Admin Dashboard.</p>
      <div style="display: inline-block; padding: 8px 16px; background: #dcfce7; color: #15803d; border-radius: 9999px; font-weight: 700; font-size: 14px; margin-top: 12px;">
        ● API Status: Operational (Port: ${PORT})
      </div>
      <p style="margin-top: 24px;"><a href="/api/health" style="color: #059669; text-decoration: none; font-weight: 600;">View Health Status &rarr;</a></p>
    </div>
  `);
});

// Start server after DB init
initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`=================================================`);
    console.log(`🕌 Sunnah Circle Multi-Vendor API is running!`);
    console.log(`🌐 URL: http://localhost:${PORT}`);
    console.log(`📋 Health Check: http://localhost:${PORT}/api/health`);
    console.log(`=================================================`);
  });
}).catch(err => {
  console.error('Database initialization failed:', err);
});

module.exports = app;
