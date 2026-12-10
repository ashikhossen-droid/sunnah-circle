import { get } from './db.js';
import { verifyJwt } from './crypto.js';

export function getJwtSecret(c) {
  if (!c.env.JWT_SECRET) {
    throw new Error('JWT_SECRET secret binding is not configured');
  }
  return c.env.JWT_SECRET;
}

async function resolveUserFromAuthHeader(c) {
  const authHeader = c.req.header('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { errorStatus: 401, errorMessage: 'Authentication required. No token provided.' };
  }
  const token = authHeader.slice(7);
  const decoded = await verifyJwt(token, getJwtSecret(c));
  const user = await get(
    c.env.DB,
    'SELECT id, name, email, role, phone, avatar, status FROM users WHERE id = ?',
    [decoded.id]
  );
  if (!user) {
    return { errorStatus: 401, errorMessage: 'User belonging to this token no longer exists.' };
  }
  if (user.status === 'blocked') {
    return {
      errorStatus: 403,
      errorMessage: 'আপনার অ্যাকাউন্টটি সাময়িকভাবে স্থগিত বা ব্লক করা হয়েছে। সহায়তার জন্য কাস্টমার সাপোর্টে যোগাযোগ করুন।'
    };
  }
  if (user.role === 'vendor') {
    const vendor = await get(c.env.DB, 'SELECT * FROM vendors WHERE user_id = ?', [user.id]);
    user.vendor = vendor || null;
  }
  return { user };
}

export const authenticate = async (c, next) => {
  try {
    const res = await resolveUserFromAuthHeader(c);
    if (res.errorStatus) {
      return c.json({ success: false, message: res.errorMessage }, res.errorStatus);
    }
    c.set('user', res.user);
    await next();
  } catch (err) {
    return c.json({ success: false, message: 'Invalid or expired token.', error: err.message }, 401);
  }
};

export const optionalAuth = async (c, next) => {
  try {
    const authHeader = c.req.header('Authorization');
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const res = await resolveUserFromAuthHeader(c);
      if (res.user) c.set('user', res.user);
    }
  } catch {
    // Ignore optional auth failures
  }
  await next();
};

export const authorize = (roles = []) => async (c, next) => {
  const user = c.get('user');
  if (!user) {
    return c.json({ success: false, message: 'User not authenticated.' }, 401);
  }
  if (roles.length && !roles.includes(user.role)) {
    return c.json(
      { success: false, message: `Forbidden. Role '${user.role}' is not authorized to access this resource.` },
      403
    );
  }
  await next();
};
