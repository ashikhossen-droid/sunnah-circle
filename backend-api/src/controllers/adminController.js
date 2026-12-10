const { randomUUID: uuidv4 } = require('crypto');
const { query, get, run } = require('../config/db');

// Master overview KPI metrics
const getAdminDashboard = async (req, res) => {
  try {
    const gmvResult = await get(`
      SELECT 
        COALESCE(SUM(total), 0) as total_gmv,
        COUNT(*) as total_orders
      FROM orders
    `);

    const commissionResult = await get(`
      SELECT COALESCE(SUM(commission_amount), 0) as total_commission
      FROM order_items
    `);

    const vendorCounts = await get(`
      SELECT 
        COUNT(CASE WHEN status = 'approved' THEN 1 END) as approved_vendors,
        COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_vendors,
        COUNT(*) as total_vendors
      FROM vendors
    `);

    const productCounts = await get(`
      SELECT 
        COUNT(CASE WHEN status = 'approved' THEN 1 END) as approved_products,
        COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_products,
        COUNT(*) as total_products
      FROM products
    `);

    const customerCount = await get(`
      SELECT COUNT(*) as total_customers FROM users WHERE role = 'customer'
    `);

    const recentOrders = await query(`
      SELECT * FROM orders ORDER BY created_at DESC LIMIT 5
    `);

    const parsedRecentOrders = recentOrders.map(o => ({
      ...o,
      tracking_timeline: o.tracking_timeline ? JSON.parse(o.tracking_timeline) : []
    }));

    const pendingModerationProducts = await query(`
      SELECT p.*, v.store_name, c.name as category_name
      FROM products p
      JOIN vendors v ON p.vendor_id = v.id
      JOIN categories c ON p.category_id = c.id
      WHERE p.status = 'pending'
      ORDER BY p.created_at ASC
      LIMIT 5
    `);

    const categoryStats = await query(`
      SELECT c.name, COUNT(p.id) as product_count
      FROM categories c
      LEFT JOIN products p ON c.id = p.category_id AND p.status = 'approved'
      GROUP BY c.id
    `);

    const paymentStats = await query(`
      SELECT payment_method, COUNT(*) as count, COALESCE(SUM(total), 0) as volume
      FROM orders
      GROUP BY payment_method
    `);

    const statsData = {
      total_gmv: gmvResult.total_gmv,
      platform_revenue: commissionResult.total_commission,
      total_commission: commissionResult.total_commission,
      total_orders: gmvResult.total_orders,
      approved_vendors: vendorCounts.approved_vendors,
      pending_vendors: vendorCounts.pending_vendors,
      total_vendors: vendorCounts.total_vendors,
      approved_products: productCounts.approved_products,
      pending_products: productCounts.pending_products,
      total_products: productCounts.total_products,
      total_customers: customerCount.total_customers
    };

    res.json({
      success: true,
      stats: statsData,
      metrics: statsData,
      recent_orders: parsedRecentOrders,
      pending_products: pendingModerationProducts.map(p => ({
        ...p,
        images: p.images ? JSON.parse(p.images) : []
      })),
      category_stats: categoryStats,
      payment_stats: paymentStats
    });
  } catch (error) {
    console.error('getAdminDashboard error:', error);
    res.status(500).json({ success: false, message: 'Failed to retrieve admin dashboard metrics.' });
  }
};

// Get list of vendors
const getVendors = async (req, res) => {
  try {
    const { status } = req.query;
    let sql = `
      SELECT v.*, u.name as owner_name, u.email as owner_email, u.email as email, u.phone as owner_phone, u.phone as phone, u.address as address,
             (SELECT COUNT(*) FROM products p WHERE p.vendor_id = v.id) as product_count,
             (SELECT COALESCE(SUM(oi.total), 0) FROM order_items oi WHERE oi.vendor_id = v.id) as total_sales
      FROM vendors v
      JOIN users u ON v.user_id = u.id
    `;
    let params = [];
    if (status) {
      sql += ' WHERE v.status = ?';
      params.push(status);
    }
    sql += ' ORDER BY v.created_at DESC';

    const vendors = await query(sql, params);
    res.json({ success: true, vendors });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to retrieve vendors.' });
  }
};

// Approve, reject, or suspend vendor
const updateVendorStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, commission_rate } = req.body;

    if (status && !['pending', 'approved', 'rejected', 'suspended'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid vendor status.' });
    }

    await run(`
      UPDATE vendors SET
        status = COALESCE(?, status),
        commission_rate = COALESCE(?, commission_rate)
      WHERE id = ?
    `, [status, commission_rate ? Number(commission_rate) : null, id]);

    // Record audit log
    if (req.user) {
      const v = await get('SELECT store_name FROM vendors WHERE id = ?', [id]);
      await run(`
        INSERT INTO audit_logs (id, actor_name, actor_role, action, target, details)
        VALUES (?, ?, ?, ?, ?, ?)
      `, [
        uuidv4(),
        req.user.name || 'Admin',
        req.user.role || 'admin',
        'VENDOR_STATUS_UPDATE',
        v ? v.store_name : id,
        `Vendor status updated to '${status || 'unchanged'}'`
      ]);
    }

    res.json({ success: true, message: 'Vendor updated successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update vendor.' });
  }
};

// Payout requests management
const getPayoutRequests = async (req, res) => {
  try {
    const { status } = req.query;
    let sql = `
      SELECT p.*, v.store_name, v.balance as current_vendor_balance, u.email as vendor_email, u.phone as vendor_phone
      FROM payouts p
      JOIN vendors v ON p.vendor_id = v.id
      JOIN users u ON v.user_id = u.id
    `;
    let params = [];
    if (status) {
      sql += ' WHERE p.status = ?';
      params.push(status);
    }
    sql += ' ORDER BY p.created_at DESC';

    const payouts = await query(sql, params);
    res.json({ success: true, payouts });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to retrieve payouts.' });
  }
};

// Approve or reject payout
const updatePayoutStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, note } = req.body; // 'approved', 'paid', 'rejected'

    if (!['approved', 'paid', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid payout status.' });
    }

    const payout = await get('SELECT * FROM payouts WHERE id = ?', [id]);
    if (!payout) return res.status(404).json({ success: false, message: 'Payout not found.' });

    // If rejected, refund balance back to vendor
    if (status === 'rejected' && payout.status !== 'rejected') {
      await run('UPDATE vendors SET balance = balance + ? WHERE id = ?', [payout.amount, payout.vendor_id]);
    }

    await run('UPDATE payouts SET status = ?, note = COALESCE(?, note) WHERE id = ?', [status, note, id]);

    res.json({ success: true, message: `Payout request marked as ${status}.` });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update payout status.' });
  }
};

// Platform settings
const getPlatformSettings = async (req, res) => {
  try {
    const settings = await query('SELECT * FROM settings');
    const settingsMap = {};
    settings.forEach(s => { settingsMap[s.key] = s.value; });
    res.json({ success: true, settings: settingsMap });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get settings.' });
  }
};

const updatePlatformSettings = async (req, res) => {
  try {
    const settingsData = (req.body && req.body.settings && typeof req.body.settings === 'object')
      ? req.body.settings 
      : req.body;

    if (!settingsData || typeof settingsData !== 'object' || Array.isArray(settingsData)) {
      return res.status(400).json({ success: false, message: 'Settings must be an object of key-values.' });
    }

    for (const [key, value] of Object.entries(settingsData)) {
      await run(
        'INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
        [key, String(value)]
      );
    }

    res.json({ success: true, message: 'Platform settings updated successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update settings.' });
  }
};

// Customer management
const getCustomers = async (req, res) => {
  try {
    const { search } = req.query;
    let sql = `
      SELECT u.id, u.name, u.email, u.phone, u.avatar, u.address, COALESCE(u.status, 'active') as status, u.created_at,
             (SELECT COUNT(*) FROM orders o WHERE o.user_id = u.id OR o.customer_email = u.email) as total_orders,
             (SELECT COALESCE(SUM(total), 0) FROM orders o WHERE (o.user_id = u.id OR o.customer_email = u.email) AND o.order_status != 'cancelled') as total_spent
      FROM users u
      WHERE u.role = 'customer'
    `;
    let params = [];
    if (search) {
      sql += ` AND (u.name LIKE ? OR u.email LIKE ? OR u.phone LIKE ?)`;
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }
    sql += ` ORDER BY total_spent DESC, u.created_at DESC`;
    const customers = await query(sql, params);
    res.json({ success: true, customers });
  } catch (error) {
    console.error('getCustomers error:', error);
    res.status(500).json({ success: false, message: 'Failed to retrieve customers.' });
  }
};

const updateCustomerStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!['active', 'blocked'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status. Choose active or blocked.' });
    }
    await run('UPDATE users SET status = ? WHERE id = ? AND role = "customer"', [status, id]);

    // Record audit log
    if (req.user) {
      const u = await get('SELECT name, email FROM users WHERE id = ?', [id]);
      await run(`
        INSERT INTO audit_logs (id, actor_name, actor_role, action, target, details)
        VALUES (?, ?, ?, ?, ?, ?)
      `, [
        uuidv4(),
        req.user.name || 'Admin',
        req.user.role || 'admin',
        status === 'blocked' ? 'CUSTOMER_BLOCKED' : 'CUSTOMER_ACTIVATED',
        u ? u.name : id,
        `Customer account status changed to '${status}'`
      ]);
    }
    res.json({ success: true, message: `Customer status updated to ${status}.` });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update customer status.' });
  }
};

// Audit logs
const getAuditLogs = async (req, res) => {
  try {
    const logs = await query('SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 50');
    res.json({ success: true, logs });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to retrieve audit logs.' });
  }
};

// Bulk product approval
const bulkApproveProducts = async (req, res) => {
  try {
    const pendingProducts = await query("SELECT id FROM products WHERE status = 'pending'");
    if (pendingProducts.length === 0) {
      return res.json({ success: true, message: 'অনুমোদনের জন্য কোনো অপেক্ষমাণ পণ্য নেই।', count: 0 });
    }
    await run("UPDATE products SET status = 'approved' WHERE status = 'pending'");
    res.json({ success: true, message: `সফলভাবে ${pendingProducts.length}টি পণ্য অনুমোদন করা হয়েছে!`, count: pendingProducts.length });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Bulk approval failed.' });
  }
};

module.exports = {
  getAdminDashboard,
  getVendors,
  updateVendorStatus,
  getPayoutRequests,
  updatePayoutStatus,
  getPlatformSettings,
  updatePlatformSettings,
  getCustomers,
  updateCustomerStatus,
  getAuditLogs,
  bulkApproveProducts
};
