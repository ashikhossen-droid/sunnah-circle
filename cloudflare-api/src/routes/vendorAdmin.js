import { Hono } from 'hono';
import { query, get, run } from '../db.js';
import { parseSanitizedJson } from '../security.js';
import { authenticate, authorize } from '../middleware.js';
import { handleAdminOrderStatus } from './orders.js';

export const vendorsRouter = new Hono();

const getPublicVendorsHandler = async (c) => {
  const vendors = await query(
    c.env.DB,
    `SELECT v.id, v.store_name, v.store_slug, v.description, v.logo, v.banner, v.status,
            u.name as owner_name, u.phone as owner_phone,
            (SELECT COUNT(*) FROM products p WHERE p.vendor_id = v.id AND p.status = 'approved') as product_count,
            (SELECT COALESCE(AVG(p.rating), 5.0) FROM products p WHERE p.vendor_id = v.id AND p.status = 'approved') as avg_rating
     FROM vendors v JOIN users u ON v.user_id = u.id
     WHERE v.status = 'approved' ORDER BY product_count DESC`
  );
  return c.json({ success: true, vendors });
};

vendorsRouter.get('/', getPublicVendorsHandler);
vendorsRouter.get('/public/all', getPublicVendorsHandler);

vendorsRouter.get('/shop/:slug', async (c) => {
  const slug = c.req.param('slug');
  const vendor = await get(
    c.env.DB,
    `SELECT v.*, u.name as owner_name, u.email as owner_email FROM vendors v JOIN users u ON v.user_id = u.id WHERE v.store_slug = ? OR v.id = ?`,
    [slug, slug]
  );
  if (!vendor) return c.json({ success: false, message: 'Vendor store not found.' }, 404);

  const products = await query(
    c.env.DB,
    `SELECT p.*, c.name AS category_name FROM products p JOIN categories c ON p.category_id = c.id
     WHERE p.vendor_id = ? AND p.status = 'approved' ORDER BY p.rating DESC, p.created_at DESC`,
    [vendor.id]
  );
  const stats = await get(
    c.env.DB,
    "SELECT COUNT(p.id) as total_products, AVG(p.rating) as avg_rating FROM products p WHERE p.vendor_id = ? AND p.status = 'approved'",
    [vendor.id]
  );

  return c.json({
    success: true,
    vendor: { ...vendor, total_products: stats ? stats.total_products : 0, avg_rating: stats?.avg_rating ? Number(stats.avg_rating).toFixed(1) : '5.0' },
    products: products.map((p) => ({ ...p, images: p.images ? JSON.parse(p.images) : [] }))
  });
});

vendorsRouter.get('/dashboard', authenticate, authorize(['vendor']), async (c) => {
  const vendor = c.get('user').vendor;
  if (!vendor) return c.json({ success: false, message: 'Vendor store required.' }, 403);

  const currentVendor = await get(c.env.DB, 'SELECT * FROM vendors WHERE id = ?', [vendor.id]);
  const productCounts = await get(
    c.env.DB,
    `SELECT COUNT(CASE WHEN status = 'approved' THEN 1 END) as approved_count,
            COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_count,
            COUNT(*) as total_count FROM products WHERE vendor_id = ?`,
    [vendor.id]
  );
  const salesMetrics = await get(
    c.env.DB,
    `SELECT COALESCE(SUM(total), 0) as gross_sales, COALESCE(SUM(vendor_earnings), 0) as total_net_earnings,
            COALESCE(SUM(commission_amount), 0) as total_commission_paid, COUNT(*) as total_items_sold
     FROM order_items WHERE vendor_id = ?`,
    [vendor.id]
  );
  const pendingOrders = await get(
    c.env.DB,
    "SELECT COUNT(*) as pending_count FROM order_items WHERE vendor_id = ? AND status = 'pending'",
    [vendor.id]
  );
  const recentOrders = await query(
    c.env.DB,
    `SELECT oi.*, o.order_number, o.customer_name, o.payment_method, o.created_at as order_date
     FROM order_items oi JOIN orders o ON oi.order_id = o.id WHERE oi.vendor_id = ? ORDER BY oi.id DESC LIMIT 5`,
    [vendor.id]
  );
  const payoutStats = await get(
    c.env.DB,
    `SELECT COALESCE(SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END), 0) as total_withdrawn,
            COALESCE(SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END), 0) as pending_payout
     FROM payouts WHERE vendor_id = ?`,
    [vendor.id]
  );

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
  return c.json({ success: true, vendor: currentVendor, stats: statsData, metrics: statsData, recent_orders: recentOrders });
});

vendorsRouter.post('/payout', authenticate, authorize(['vendor']), async (c) => {
  const vendor = c.get('user').vendor;
  const body = await parseSanitizedJson(c);
  if (!body) return c.json({ success: false, message: 'Malformed JSON payload.' }, 400);

  const numAmount = Number(body.amount);
  if (!body.amount || isNaN(numAmount) || numAmount <= 0 || !body.payment_method || !body.account_details) {
    return c.json({ success: false, message: 'Please provide valid payout amount and account details.' }, 400);
  }
  const currentVendor = await get(c.env.DB, 'SELECT balance FROM vendors WHERE id = ?', [vendor.id]);
  if (!currentVendor || currentVendor.balance < numAmount) {
    return c.json({ success: false, message: `Insufficient balance. Available balance is ৳${(currentVendor?.balance || 0).toFixed(2)}.` }, 400);
  }

  const payoutId = crypto.randomUUID();
  await run(
    c.env.DB,
    "INSERT INTO payouts (id, vendor_id, amount, payment_method, account_details, note, status) VALUES (?, ?, ?, ?, ?, ?, 'pending')",
    [payoutId, vendor.id, numAmount, body.payment_method, body.account_details, body.note || 'উত্তোলন']
  );
  await run(c.env.DB, 'UPDATE vendors SET balance = balance - ? WHERE id = ?', [numAmount, vendor.id]);
  return c.json({ success: true, message: 'Payout request submitted to platform admin for review.', payoutId }, 201);
});

vendorsRouter.get('/payouts', authenticate, authorize(['vendor']), async (c) => {
  const payouts = await query(c.env.DB, 'SELECT * FROM payouts WHERE vendor_id = ? ORDER BY created_at DESC', [c.get('user').vendor.id]);
  return c.json({ success: true, payouts });
});

vendorsRouter.put('/settings', authenticate, authorize(['vendor']), async (c) => {
  const vendor = c.get('user').vendor;
  const body = await parseSanitizedJson(c);
  if (!body) return c.json({ success: false, message: 'Malformed JSON payload.' }, 400);

  await run(
    c.env.DB,
    `UPDATE vendors SET store_name = COALESCE(?, store_name), description = COALESCE(?, description),
                        logo = COALESCE(?, logo), banner = COALESCE(?, banner) WHERE id = ?`,
    [body.store_name ?? null, body.description ?? null, body.logo ?? null, body.banner ?? null, vendor.id]
  );
  const updated = await get(c.env.DB, 'SELECT * FROM vendors WHERE id = ?', [vendor.id]);
  return c.json({ success: true, message: 'Store settings updated successfully!', vendor: updated });
});

export const adminRouter = new Hono();
adminRouter.use('*', authenticate, authorize(['admin']));

adminRouter.get('/dashboard', async (c) => {
  const gmv = await get(c.env.DB, 'SELECT COALESCE(SUM(total), 0) as total_gmv, COUNT(*) as total_orders FROM orders');
  const comm = await get(c.env.DB, 'SELECT COALESCE(SUM(commission_amount), 0) as total_commission FROM order_items');
  const vc = await get(
    c.env.DB,
    "SELECT COUNT(CASE WHEN status='approved' THEN 1 END) as approved_vendors, COUNT(CASE WHEN status='pending' THEN 1 END) as pending_vendors, COUNT(*) as total_vendors FROM vendors"
  );
  const pc = await get(
    c.env.DB,
    "SELECT COUNT(CASE WHEN status='approved' THEN 1 END) as approved_products, COUNT(CASE WHEN status='pending' THEN 1 END) as pending_products, COUNT(*) as total_products FROM products"
  );
  const cc = await get(c.env.DB, "SELECT COUNT(*) as total_customers FROM users WHERE role = 'customer'");
  const recentOrders = await query(c.env.DB, 'SELECT * FROM orders ORDER BY created_at DESC LIMIT 5');
  const pendingProducts = await query(
    c.env.DB,
    "SELECT p.*, v.store_name, c.name as category_name FROM products p JOIN vendors v ON p.vendor_id = v.id JOIN categories c ON p.category_id = c.id WHERE p.status = 'pending' ORDER BY p.created_at ASC LIMIT 5"
  );
  const categoryStats = await query(
    c.env.DB,
    "SELECT c.name, COUNT(p.id) as product_count FROM categories c LEFT JOIN products p ON c.id = p.category_id AND p.status = 'approved' GROUP BY c.id"
  );
  const paymentStats = await query(
    c.env.DB,
    'SELECT payment_method, COUNT(*) as count, COALESCE(SUM(total), 0) as volume FROM orders GROUP BY payment_method'
  );

  const statsData = {
    total_gmv: gmv.total_gmv,
    platform_revenue: comm.total_commission,
    total_commission: comm.total_commission,
    total_orders: gmv.total_orders,
    approved_vendors: vc.approved_vendors,
    pending_vendors: vc.pending_vendors,
    total_vendors: vc.total_vendors,
    approved_products: pc.approved_products,
    pending_products: pc.pending_products,
    total_products: pc.total_products,
    total_customers: cc.total_customers
  };
  return c.json({
    success: true,
    stats: statsData,
    metrics: statsData,
    recent_orders: recentOrders.map((o) => ({ ...o, tracking_timeline: o.tracking_timeline ? JSON.parse(o.tracking_timeline) : [] })),
    pending_products: pendingProducts.map((p) => ({ ...p, images: p.images ? JSON.parse(p.images) : [] })),
    category_stats: categoryStats,
    payment_stats: paymentStats
  });
});

adminRouter.get('/vendors', async (c) => {
  const status = c.req.query('status');
  let sql = `SELECT v.*, u.name as owner_name, u.email as owner_email, u.email as email, u.phone as owner_phone, u.phone as phone, u.address as address,
                    (SELECT COUNT(*) FROM products p WHERE p.vendor_id = v.id) as product_count,
                    (SELECT COALESCE(SUM(oi.total), 0) FROM order_items oi WHERE oi.vendor_id = v.id) as total_sales
             FROM vendors v JOIN users u ON v.user_id = u.id`;
  const params = [];
  if (status) {
    sql += ' WHERE v.status = ?';
    params.push(status);
  }
  sql += ' ORDER BY v.created_at DESC';
  const vendors = await query(c.env.DB, sql, params);
  return c.json({ success: true, vendors });
});

adminRouter.put('/vendors/:id/status', async (c) => {
  const id = c.req.param('id');
  const body = await parseSanitizedJson(c);
  if (!body) return c.json({ success: false, message: 'Malformed JSON payload.' }, 400);

  if (body.status && !['pending', 'approved', 'rejected', 'suspended'].includes(body.status)) {
    return c.json({ success: false, message: 'Invalid vendor status.' }, 400);
  }
  await run(
    c.env.DB,
    'UPDATE vendors SET status = COALESCE(?, status), commission_rate = COALESCE(?, commission_rate) WHERE id = ?',
    [body.status ?? null, body.commission_rate ? Number(body.commission_rate) : null, id]
  );

  const user = c.get('user');
  const v = await get(c.env.DB, 'SELECT store_name FROM vendors WHERE id = ?', [id]);
  await run(
    c.env.DB,
    'INSERT INTO audit_logs (id, actor_name, actor_role, action, target, details) VALUES (?, ?, ?, ?, ?, ?)',
    [crypto.randomUUID(), user.name || 'Admin', user.role || 'admin', 'VENDOR_STATUS_UPDATE', v ? v.store_name : id, `Vendor status updated to '${body.status || 'unchanged'}'`]
  );
  return c.json({ success: true, message: 'Vendor updated successfully.' });
});

adminRouter.get('/payouts', async (c) => {
  const status = c.req.query('status');
  let sql = `SELECT p.*, v.store_name, v.balance as current_vendor_balance, u.email as vendor_email, u.phone as vendor_phone
             FROM payouts p JOIN vendors v ON p.vendor_id = v.id JOIN users u ON v.user_id = u.id`;
  const params = [];
  if (status) {
    sql += ' WHERE p.status = ?';
    params.push(status);
  }
  sql += ' ORDER BY p.created_at DESC';
  const payouts = await query(c.env.DB, sql, params);
  return c.json({ success: true, payouts });
});

adminRouter.put('/payouts/:id/status', async (c) => {
  const id = c.req.param('id');
  const body = await parseSanitizedJson(c);
  if (!body || !['approved', 'paid', 'rejected'].includes(body.status)) {
    return c.json({ success: false, message: 'Invalid payout status.' }, 400);
  }
  const payout = await get(c.env.DB, 'SELECT * FROM payouts WHERE id = ?', [id]);
  if (!payout) return c.json({ success: false, message: 'Payout not found.' }, 404);

  if (body.status === 'rejected' && payout.status !== 'rejected') {
    await run(c.env.DB, 'UPDATE vendors SET balance = balance + ? WHERE id = ?', [payout.amount, payout.vendor_id]);
  }
  await run(c.env.DB, 'UPDATE payouts SET status = ?, note = COALESCE(?, note) WHERE id = ?', [body.status, body.note ?? null, id]);
  return c.json({ success: true, message: `Payout request marked as ${body.status}.` });
});

adminRouter.put('/orders/:id/status', handleAdminOrderStatus);

adminRouter.get('/settings', async (c) => {
  const settings = await query(c.env.DB, 'SELECT * FROM settings');
  const map = {};
  settings.forEach((s) => { map[s.key] = s.value; });
  return c.json({ success: true, settings: map });
});

adminRouter.put('/settings', async (c) => {
  const body = await parseSanitizedJson(c);
  const settingsData = body?.settings && typeof body.settings === 'object' ? body.settings : body;
  if (!settingsData || typeof settingsData !== 'object' || Array.isArray(settingsData)) {
    return c.json({ success: false, message: 'Settings must be an object of key-values.' }, 400);
  }
  for (const [key, value] of Object.entries(settingsData)) {
    await run(c.env.DB, 'INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value', [key, String(value)]);
  }
  return c.json({ success: true, message: 'Platform settings updated successfully.' });
});

adminRouter.get('/customers', async (c) => {
  const search = c.req.query('search');
  let sql = `SELECT u.id, u.name, u.email, u.phone, u.avatar, u.address, COALESCE(u.status, 'active') as status, u.created_at,
                    (SELECT COUNT(*) FROM orders o WHERE o.user_id = u.id OR o.customer_email = u.email) as total_orders,
                    (SELECT COALESCE(SUM(total), 0) FROM orders o WHERE (o.user_id = u.id OR o.customer_email = u.email) AND o.order_status != 'cancelled') as total_spent
             FROM users u WHERE u.role = 'customer'`;
  const params = [];
  if (search) {
    sql += ' AND (u.name LIKE ? OR u.email LIKE ? OR u.phone LIKE ?)';
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  sql += ' ORDER BY total_spent DESC, u.created_at DESC';
  const customers = await query(c.env.DB, sql, params);
  return c.json({ success: true, customers });
});

adminRouter.put('/customers/:id/status', async (c) => {
  const id = c.req.param('id');
  const body = await parseSanitizedJson(c);
  if (!body || !['active', 'blocked'].includes(body.status)) {
    return c.json({ success: false, message: 'Invalid status. Choose active or blocked.' }, 400);
  }
  await run(c.env.DB, "UPDATE users SET status = ? WHERE id = ? AND role = 'customer'", [body.status, id]);
  const user = c.get('user');
  const u = await get(c.env.DB, 'SELECT name FROM users WHERE id = ?', [id]);
  await run(
    c.env.DB,
    'INSERT INTO audit_logs (id, actor_name, actor_role, action, target, details) VALUES (?, ?, ?, ?, ?, ?)',
    [crypto.randomUUID(), user.name || 'Admin', user.role || 'admin', body.status === 'blocked' ? 'CUSTOMER_BLOCKED' : 'CUSTOMER_ACTIVATED', u ? u.name : id, `Customer account status changed to '${body.status}'`]
  );
  return c.json({ success: true, message: `Customer status updated to ${body.status}.` });
});

adminRouter.get('/audit-logs', async (c) => {
  const logs = await query(c.env.DB, 'SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 50');
  return c.json({ success: true, logs });
});

adminRouter.put('/products/bulk-approve', async (c) => {
  const pending = await query(c.env.DB, "SELECT id FROM products WHERE status = 'pending'");
  if (pending.length === 0) {
    return c.json({ success: true, message: 'অনুমোদনের জন্য কোনো অপেক্ষমাণ পণ্য নেই।', count: 0 });
  }
  await run(c.env.DB, "UPDATE products SET status = 'approved' WHERE status = 'pending'");
  return c.json({ success: true, message: `সফলভাবে ${pending.length}টি পণ্য অনুমোদন করা হয়েছে!`, count: pending.length });
});
