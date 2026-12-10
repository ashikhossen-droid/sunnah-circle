import { Hono } from 'hono';
import { get, run } from '../db.js';
import { hashPassword, verifyPassword, signJwt } from '../crypto.js';
import { parseSanitizedJson } from '../security.js';
import { authenticate, getJwtSecret } from '../middleware.js';

const auth = new Hono();

auth.post('/register', async (c) => {
  const body = await parseSanitizedJson(c);
  if (!body) return c.json({ success: false, message: 'Malformed JSON payload.' }, 400);

  const { name, email, password, phone, role = 'customer', store_name, description } = body;
  if (!name || !email || !password) {
    return c.json({ success: false, message: 'Please provide name, email, and password.' }, 400);
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return c.json({ success: false, message: 'Please provide a valid email address.' }, 400);
  }

  if (typeof password !== 'string' || password.length < 6) {
    return c.json({ success: false, message: 'Password must be at least 6 characters long.' }, 400);
  }

  const normalizedEmail = email.toLowerCase().trim();
  const existing = await get(c.env.DB, 'SELECT id FROM users WHERE email = ?', [normalizedEmail]);
  if (existing) {
    return c.json({ success: false, message: 'An account with this email already exists.' }, 400);
  }

  const hashedPassword = await hashPassword(password);
  const userId = crypto.randomUUID();
  const assignedRole = role === 'vendor' ? 'vendor' : 'customer';

  await run(
    c.env.DB,
    `INSERT INTO users (id, name, email, password, role, phone, avatar) VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      userId,
      name.trim(),
      normalizedEmail,
      hashedPassword,
      assignedRole,
      phone ? phone.trim() : '',
      `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name.trim())}`
    ]
  );

  let vendorInfo = null;
  if (assignedRole === 'vendor') {
    const vendorId = crypto.randomUUID();
    const storeName = store_name || `${name.trim()}'s Official Store`;
    const randSuffix = (crypto.getRandomValues(new Uint32Array(1))[0] % 9000) + 1000;
    const storeSlug = storeName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') + '-' + randSuffix;

    await run(
      c.env.DB,
      `INSERT INTO vendors (id, user_id, store_name, store_slug, description, logo, banner, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')`,
      [
        vendorId,
        userId,
        storeName,
        storeSlug,
        description || 'Welcome to our verified marketplace seller store.',
        `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(storeName)}`,
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80'
      ]
    );
    vendorInfo = await get(c.env.DB, 'SELECT * FROM vendors WHERE id = ?', [vendorId]);
  }

  const token = await signJwt({ id: userId, email: normalizedEmail, role: assignedRole }, getJwtSecret(c));
  return c.json(
    {
      success: true,
      message: assignedRole === 'vendor'
        ? 'Vendor account registered! Awaiting admin review.'
        : 'Account created successfully!',
      token,
      user: {
        id: userId,
        name: name.trim(),
        email: normalizedEmail,
        role: assignedRole,
        phone: phone ? phone.trim() : '',
        vendor: vendorInfo
      }
    },
    201
  );
});

auth.post('/login', async (c) => {
  const body = await parseSanitizedJson(c);
  if (!body) return c.json({ success: false, message: 'Malformed JSON payload.' }, 400);

  const { email, password } = body;
  if (!email || !password) {
    return c.json({ success: false, message: 'Please provide email and password.' }, 400);
  }

  const user = await get(c.env.DB, 'SELECT * FROM users WHERE email = ?', [email.toLowerCase().trim()]);
  if (!user) {
    return c.json({ success: false, message: 'Invalid email or password.' }, 401);
  }

  if (user.status === 'blocked') {
    return c.json(
      {
        success: false,
        message: 'আপনার অ্যাকাউন্টটি সাময়িকভাবে স্থগিত বা ব্লক করা হয়েছে। সহায়তার জন্য অ্যাডমিনের সাথে যোগাযোগ করুন।'
      },
      403
    );
  }

  const isMatch = await verifyPassword(password, user.password);
  if (!isMatch) {
    return c.json({ success: false, message: 'Invalid email or password.' }, 401);
  }

  let vendorInfo = null;
  if (user.role === 'vendor') {
    vendorInfo = await get(c.env.DB, 'SELECT * FROM vendors WHERE user_id = ?', [user.id]);
  }

  const token = await signJwt({ id: user.id, email: user.email, role: user.role }, getJwtSecret(c));
  return c.json({
    success: true,
    message: 'Logged in successfully!',
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      avatar: user.avatar,
      vendor: vendorInfo
    }
  });
});

auth.get('/me', authenticate, async (c) => {
  return c.json({ success: true, user: c.get('user') });
});

auth.put('/profile', authenticate, async (c) => {
  const body = await parseSanitizedJson(c);
  if (!body) return c.json({ success: false, message: 'Malformed JSON payload.' }, 400);

  const user = c.get('user');
  const { name, phone, address, avatar } = body;
  await run(
    c.env.DB,
    'UPDATE users SET name = COALESCE(?, name), phone = COALESCE(?, phone), address = COALESCE(?, address), avatar = COALESCE(?, avatar) WHERE id = ?',
    [name ?? null, phone ?? null, address ?? null, avatar ?? null, user.id]
  );
  const updatedUser = await get(
    c.env.DB,
    'SELECT id, name, email, role, phone, avatar, address FROM users WHERE id = ?',
    [user.id]
  );
  return c.json({ success: true, message: 'Profile updated successfully!', user: updatedUser });
});

export default auth;
