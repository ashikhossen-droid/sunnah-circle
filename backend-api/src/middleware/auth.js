const jwt = require('jsonwebtoken');
const { get } = require('../config/db');

const JWT_SECRET = process.env.JWT_SECRET || 'sunnah_circle_secure_jwt_token_256bit_sha_signature_key_2026_alhamdulillah';

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'Authentication required. No token provided.' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);

    const user = await get('SELECT id, name, email, role, phone, avatar, status FROM users WHERE id = ?', [decoded.id]);
    if (!user) {
      return res.status(401).json({ success: false, message: 'User belonging to this token no longer exists.' });
    }

    if (user.status === 'blocked') {
      return res.status(403).json({
        success: false,
        message: 'আপনার অ্যাকাউন্টটি সাময়িকভাবে স্থগিত বা ব্লক করা হয়েছে। সহায়তার জন্য কাস্টমার সাপোর্টে যোগাযোগ করুন।'
      });
    }

    // If user is vendor, attach vendor details
    if (user.role === 'vendor') {
      const vendor = await get('SELECT * FROM vendors WHERE user_id = ?', [user.id]);
      user.vendor = vendor || null;
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Invalid or expired token.', error: error.message });
  }
};

const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      const decoded = jwt.verify(token, JWT_SECRET);
      const user = await get('SELECT id, name, email, role, phone, avatar, status FROM users WHERE id = ?', [decoded.id]);
      if (user && user.status !== 'blocked') {
        if (user.role === 'vendor') {
          const vendor = await get('SELECT * FROM vendors WHERE user_id = ?', [user.id]);
          user.vendor = vendor || null;
        }
        req.user = user;
      }
    }
  } catch (e) {
    // Ignore optional auth failures
  }
  next();
};

const authorize = (roles = []) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'User not authenticated.' });
    }

    if (roles.length && !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Forbidden. Role '${req.user.role}' is not authorized to access this resource.`
      });
    }

    next();
  };
};

module.exports = {
  JWT_SECRET,
  authenticate,
  optionalAuth,
  authorize
};
