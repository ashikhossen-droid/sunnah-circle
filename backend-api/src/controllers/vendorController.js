const { randomUUID: uuidv4 } = require('crypto');
const { query, get, run } = require('../config/db');

// Public vendor profile & products
const getPublicVendors = async (req, res) => {
  try {
    const vendors = await query(`
      SELECT v.id, v.store_name, v.store_slug, v.description, v.logo, v.banner, v.status,
             u.name as owner_name, u.phone as owner_phone,
             (SELECT COUNT(*) FROM products p WHERE p.vendor_id = v.id AND p.status = 'approved') as product_count,
             (SELECT COALESCE(AVG(p.rating), 5.0) FROM products p WHERE p.vendor_id = v.id AND p.status = 'approved') as avg_rating
      FROM vendors v
      JOIN users u ON v.user_id = u.id
      WHERE v.status = 'approved'
      ORDER BY product_count DESC
    `);
    res.json({ success: true, vendors });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch public vendors.' });
  }
};

const getPublicVendorShop = async (req, res) => {
  try {
    const { slug } = req.params;
    const vendor = await get(`
      SELECT v.*, u.name as owner_name, u.email as owner_email
      FROM vendors v
      JOIN users u ON v.user_id = u.id
      WHERE v.store_slug = ? OR v.id = ?
    `, [slug, slug]);

    if (!vendor) {
      return res.status(404).json({ success: false, message: 'Vendor store not found.' });
    }

    const products = await query(`
      SELECT p.*, c.name AS category_name
      FROM products p
      JOIN categories c ON p.category_id = c.id
      WHERE p.vendor_id = ? AND p.status = 'approved'
      ORDER BY p.rating DESC, p.created_at DESC
    `, [vendor.id]);

    const stats = await get(`
      SELECT COUNT(p.id) as total_products, AVG(p.rating) as avg_rating
      FROM products p 
      WHERE p.vendor_id = ? AND p.status = 'approved'
    `, [vendor.id]);

    res.json({
      success: true,
      vendor: {
        ...vendor,
        total_products: stats ? stats.total_products : 0,
        avg_rating: stats && stats.avg_rating ? Number(stats.avg_rating).toFixed(1) : '5.0'
      },
      products: products.map(p => ({ ...p, images: p.images ? JSON.parse(p.images) : [] }))
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch vendor shop.' });
  }
};

// Vendor dashboard overview metrics
const getVendorDashboard = async (req, res) => {
  try {
    const vendor = req.user.vendor;
    if (!vendor) return res.status(403).json({ success: false, message: 'Vendor store required.' });

    // Refresh vendor details
    const currentVendor = await get('SELECT * FROM vendors WHERE id = ?', [vendor.id]);

    // Total products count
    const productCounts = await get(`
      SELECT 
        COUNT(CASE WHEN status = 'approved' THEN 1 END) as approved_count,
        COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_count,
        COUNT(*) as total_count
      FROM products WHERE vendor_id = ?
    `, [vendor.id]);

    // Order items metrics
    const salesMetrics = await get(`
      SELECT 
        COALESCE(SUM(total), 0) as gross_sales,
        COALESCE(SUM(vendor_earnings), 0) as total_net_earnings,
        COALESCE(SUM(commission_amount), 0) as total_commission_paid,
        COUNT(*) as total_items_sold
      FROM order_items 
      WHERE vendor_id = ?
    `, [vendor.id]);

    // Pending orders count
    const pendingOrders = await get(`
      SELECT COUNT(*) as pending_count 
      FROM order_items 
      WHERE vendor_id = ? AND status = 'pending'
    `, [vendor.id]);

    // Recent orders
    const recentOrders = await query(`
      SELECT oi.*, o.order_number, o.customer_name, o.payment_method, o.created_at as order_date
      FROM order_items oi
      JOIN orders o ON oi.order_id = o.id
      WHERE oi.vendor_id = ?
      ORDER BY oi.id DESC
      LIMIT 5
    `, [vendor.id]);

    // Payout stats
    const payoutStats = await get(`
      SELECT 
        COALESCE(SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END), 0) as total_withdrawn,
        COALESCE(SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END), 0) as pending_payout
      FROM payouts
      WHERE vendor_id = ?
    `, [vendor.id]);

    const statsData = {
      store_name: currentVendor.store_name,
      balance: currentVendor.balance,
      status: currentVendor.status,
      commission_rate: currentVendor.commission_rate,
      total_products: productCounts.total_count,
      approved_products: productCounts.approved_count,
      pending_products: productCounts.pending_count,
      gross_sales: salesMetrics.gross_sales,
      total_sales: salesMetrics.gross_sales,
      total_net_earnings: salesMetrics.total_net_earnings,
      net_earnings: salesMetrics.total_net_earnings,
      total_commission_paid: salesMetrics.total_commission_paid,
      total_items_sold: salesMetrics.total_items_sold,
      pending_orders: pendingOrders.pending_count,
      total_withdrawn: payoutStats.total_withdrawn,
      pending_payout: payoutStats.pending_payout
    };

    res.json({
      success: true,
      vendor: currentVendor,
      stats: statsData,
      metrics: statsData,
      recent_orders: recentOrders
    });
  } catch (error) {
    console.error('getVendorDashboard error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch vendor dashboard.' });
  }
};

// Request Payout
const requestPayout = async (req, res) => {
  try {
    const vendor = req.user.vendor;
    const { amount, payment_method, account_details, note } = req.body;
    const numAmount = Number(amount);

    if (!amount || isNaN(numAmount) || numAmount <= 0 || !payment_method || !account_details) {
      return res.status(400).json({ success: false, message: 'Please provide valid payout amount and account details.' });
    }

    const currentVendor = await get('SELECT balance FROM vendors WHERE id = ?', [vendor.id]);
    if (!currentVendor || currentVendor.balance < numAmount) {
      return res.status(400).json({
        success: false,
        message: `Insufficient balance. Available balance is ৳${(currentVendor?.balance || 0).toFixed(2)}.`
      });
    }

    const payoutId = uuidv4();
    await run(`
      INSERT INTO payouts (id, vendor_id, amount, payment_method, account_details, note, status)
      VALUES (?, ?, ?, ?, ?, ?, 'pending')
    `, [payoutId, vendor.id, numAmount, payment_method, account_details, note || 'উত্তোলন']);

    // Deduct from balance
    await run('UPDATE vendors SET balance = balance - ? WHERE id = ?', [numAmount, vendor.id]);

    res.status(201).json({
      success: true,
      message: 'Payout request submitted to platform admin for review.',
      payoutId
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to submit payout request.' });
  }
};

// Get payout history
const getPayouts = async (req, res) => {
  try {
    const vendor = req.user.vendor;
    const payouts = await query(`
      SELECT * FROM payouts WHERE vendor_id = ? ORDER BY created_at DESC
    `, [vendor.id]);

    res.json({ success: true, payouts });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to retrieve payouts.' });
  }
};

// Update store settings
const updateStoreSettings = async (req, res) => {
  try {
    const vendor = req.user.vendor;
    const { store_name, description, logo, banner } = req.body;

    await run(`
      UPDATE vendors SET
        store_name = COALESCE(?, store_name),
        description = COALESCE(?, description),
        logo = COALESCE(?, logo),
        banner = COALESCE(?, banner)
      WHERE id = ?
    `, [store_name, description, logo, banner, vendor.id]);

    const updated = await get('SELECT * FROM vendors WHERE id = ?', [vendor.id]);
    res.json({ success: true, message: 'Store settings updated successfully!', vendor: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update store settings.' });
  }
};

module.exports = {
  getPublicVendors,
  getPublicVendorShop,
  getVendorDashboard,
  requestPayout,
  getPayouts,
  updateStoreSettings
};
