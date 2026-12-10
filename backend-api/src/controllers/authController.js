const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { randomUUID: uuidv4 } = require('crypto');
const { query, get, run } = require('../config/db');
const { JWT_SECRET } = require('../middleware/auth');

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '30d' }
  );
};

// Register customer or vendor
const register = async (req, res) => {
  try {
    const { name, email, password, phone, role = 'customer', store_name, description } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide name, email, and password.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid email address.' });
    }

    if (typeof password !== 'string' || password.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters long.' });
    }

    const existingUser = await get('SELECT id FROM users WHERE email = ?', [email.toLowerCase().trim()]);
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'An account with this email already exists.' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const userId = uuidv4();
    const assignedRole = role === 'vendor' ? 'vendor' : 'customer';

    await run(
      `INSERT INTO users (id, name, email, password, role, phone, avatar) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        name.trim(),
        email.toLowerCase().trim(),
        hashedPassword,
        assignedRole,
        phone ? phone.trim() : '',
        `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name.trim())}`
      ]
    );

    let vendorInfo = null;
    if (assignedRole === 'vendor') {
      const vendorId = uuidv4();
      const storeName = store_name || `${name.trim()}'s Official Store`;
      const storeSlug = storeName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') + '-' + Math.floor(1000 + Math.random() * 9000);

      await run(
        `INSERT INTO vendors (id, user_id, store_name, store_slug, description, logo, banner, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          vendorId,
          userId,
          storeName,
          storeSlug,
          description || 'Welcome to our verified marketplace seller store.',
          `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(storeName)}`,
          'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80',
          'pending' // Pending approval by Super Admin
        ]
      );

      vendorInfo = await get('SELECT * FROM vendors WHERE id = ?', [vendorId]);
    }

    const token = generateToken({ id: userId, email: email.toLowerCase().trim(), role: assignedRole });

    return res.status(201).json({
      success: true,
      message: assignedRole === 'vendor' 
        ? 'Vendor account registered! Awaiting admin review.' 
        : 'Account created successfully!',
      token,
      user: {
        id: userId,
        name: name.trim(),
        email: email.toLowerCase().trim(),
        role: assignedRole,
        phone: phone ? phone.trim() : '',
        vendor: vendorInfo
      }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ success: false, message: 'Registration failed due to a server error. Please try again.' });
  }
};

// Login user
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password.' });
    }

    const user = await get('SELECT * FROM users WHERE email = ?', [email.toLowerCase().trim()]);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    if (user.status === 'blocked') {
      return res.status(403).json({
        success: false,
        message: 'আপনার অ্যাকাউন্টটি সাময়িকভাবে স্থগিত বা ব্লক করা হয়েছে। সহায়তার জন্য অ্যাডমিনের সাথে যোগাযোগ করুন।'
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    let vendorInfo = null;
    if (user.role === 'vendor') {
      vendorInfo = await get('SELECT * FROM vendors WHERE user_id = ?', [user.id]);
    }

    const token = generateToken(user);

    return res.json({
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
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Login failed due to a server error. Please try again.' });
  }
};

// Get current user profile
const getMe = async (req, res) => {
  try {
    return res.json({
      success: true,
      user: req.user
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch user profile.' });
  }
};

// Update profile
const updateProfile = async (req, res) => {
  try {
    const { name, phone, address, avatar } = req.body;
    await run(
      'UPDATE users SET name = COALESCE(?, name), phone = COALESCE(?, phone), address = COALESCE(?, address), avatar = COALESCE(?, avatar) WHERE id = ?',
      [name, phone, address, avatar, req.user.id]
    );

    const updatedUser = await get('SELECT id, name, email, role, phone, avatar, address FROM users WHERE id = ?', [req.user.id]);
    return res.json({ success: true, message: 'Profile updated successfully!', user: updatedUser });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update profile.' });
  }
};

module.exports = {
  register,
  login,
  getMe,
  updateProfile
};
