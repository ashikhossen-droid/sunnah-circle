/**
 * Sunnah Circle Enterprise Security Middleware Suite
 * OWASP Top 10 Protections:
 * - Security Headers (CSP, FrameGuard, NoSniff, ReferrerPolicy)
 * - Anti-Fingerprinting (Hide X-Powered-By)
 * - In-Memory Sliding-Window Rate Limiting (Brute-Force & DoS Mitigation)
 * - Input & XSS Sanitization (Stored & Reflected XSS Neutralization)
 * - Safe JSON Error Boundary
 */

// In-memory bucket store for IP-based rate limiting
const rateLimitStores = new Map();

/**
 * Creates an in-memory sliding window rate limiter
 * @param {Object} options - { windowMs: number, max: number, message: string }
 */
const createRateLimiter = ({ windowMs = 60 * 1000, max = 100, message = 'Too many requests. Please try again later.' }) => {
  const store = new Map();

  // Periodic cleanup of expired buckets every 2 minutes
  setInterval(() => {
    const now = Date.now();
    for (const [ip, record] of store.entries()) {
      if (now - record.resetTime > windowMs) {
        store.delete(ip);
      }
    }
  }, 2 * 60 * 1000).unref();

  return (req, res, next) => {
    // Determine client IP address
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
    const now = Date.now();

    let record = store.get(ip);
    if (!record || now > record.resetTime) {
      record = { count: 1, resetTime: now + windowMs };
      store.set(ip, record);
    } else {
      record.count += 1;
    }

    const remaining = Math.max(0, max - record.count);
    const resetSeconds = Math.ceil((record.resetTime - now) / 1000);

    res.setHeader('X-RateLimit-Limit', max);
    res.setHeader('X-RateLimit-Remaining', remaining);
    res.setHeader('X-RateLimit-Reset', resetSeconds);

    if (record.count > max) {
      res.setHeader('Retry-After', resetSeconds);
      return res.status(429).json({
        success: false,
        message,
        retryAfter: resetSeconds
      });
    }

    next();
  };
};

/**
 * Specialized Rate Limiters for High-Risk Routes
 */
const authRateLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  max: 20, // 20 attempts per minute per IP to prevent brute-force attacks
  message: 'অতিরিক্ত লগইন বা রেজিস্ট্রেশন প্রচেষ্টার কারণে সাময়িক ব্লক। অনুগ্রহ করে কিছুক্ষণ অপেক্ষা করুন।'
});

const orderRateLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  max: 30, // 30 orders/checkouts per minute per IP
  message: 'অর্ডার সাবমিশনের লিমিট অতিক্রম করেছে। অনুগ্রহ করে ১ মিনিট পর চেষ্টা করুন।'
});

const reviewRateLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  max: 15, // 15 reviews per minute
  message: 'অল্প সময়ে খুব বেশি রিভিউ জমা দেওয়া হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর চেষ্টা করুন।'
});

const generalRateLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  max: 600, // 600 requests per minute for general endpoints
  message: 'রিকোয়েস্ট লিমিট ছাড়িয়েছে। অনুগ্রহ করে পরে চেষ্টা করুন।'
});

/**
 * HTTP Security Headers Middleware (OWASP Secure Headers)
 */
const securityHeaders = (req, res, next) => {
  // Prevent clickjacking by restricting frame embedding
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');

  // Prevent MIME type sniffing
  res.setHeader('X-Content-Type-Options', 'nosniff');

  // Enable XSS filtering in browsers
  res.setHeader('X-XSS-Protection', '1; mode=block');

  // Control referrer information leakage
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  // Restrict sensitive hardware features
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(self)');

  // Content Security Policy (CSP)
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; " +
    "img-src 'self' data: https: http://localhost:5000 http://127.0.0.1:5000 blob:; " +
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.tailwindcss.com; " +
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
    "font-src 'self' https://fonts.gstatic.com data:; " +
    "connect-src 'self' http://localhost:* http://127.0.0.1:*; " +
    "frame-ancestors 'self';"
  );

  // Remove technology fingerprinting header
  res.removeHeader('X-Powered-By');

  next();
};

/**
 * Recursive XSS and HTML Tag Sanitizer
 * Neutralizes <script>, <iframe>, event handlers, javascript: pseudo-protocol
 */
const sanitizeString = (str) => {
  if (typeof str !== 'string') return str;
  return str
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remove <script> tags
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '') // Remove <iframe> tags
    .replace(/<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi, '') // Remove <object> tags
    .replace(/<embed\b[^<]*(?:(?!<\/embed>)<[^<]*)*<\/embed>/gi, '')   // Remove <embed> tags
    .replace(/javascript:[^"']*/gi, '')                                // Remove javascript: URIs
    .replace(/on\w+\s*=\s*(?:'[^']*'|"[^"]*"|[^\s>]+)/gi, '')         // Remove inline event handlers (onerror, onload, onclick)
    .trim();
};

const sanitizeObject = (obj) => {
  if (!obj || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) {
    return obj.map(sanitizeObject);
  }
  const clean = {};
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === 'string') {
      clean[key] = sanitizeString(value);
    } else if (typeof value === 'object' && value !== null) {
      clean[key] = sanitizeObject(value);
    } else {
      clean[key] = value;
    }
  }
  return clean;
};

const xssSanitizer = (req, res, next) => {
  if (req.body && typeof req.body === 'object') {
    req.body = sanitizeObject(req.body);
  }
  if (req.query && typeof req.query === 'object') {
    req.query = sanitizeObject(req.query);
  }
  if (req.params && typeof req.params === 'object') {
    req.params = sanitizeObject(req.params);
  }
  next();
};

/**
 * Error boundary for malformed JSON payloads
 */
const jsonErrorHandler = (err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON payload received. Request was rejected for security.'
    });
  }
  next();
};

module.exports = {
  createRateLimiter,
  authRateLimiter,
  orderRateLimiter,
  reviewRateLimiter,
  generalRateLimiter,
  securityHeaders,
  xssSanitizer,
  sanitizeString,
  jsonErrorHandler
};
