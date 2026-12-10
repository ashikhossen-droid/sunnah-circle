import { Hono } from 'hono';
import { query, get, run } from '../db.js';
import { parseSanitizedJson } from '../security.js';
import { authenticate, authorize, optionalAuth } from '../middleware.js';

const orders = new Hono();

const handleCreateOrder = async (c) => {
  const body = await parseSanitizedJson(c);
  if (!body) return c.json({ success: false, message: 'Malformed JSON payload.' }, 400);

  const { customer_name, customer_email, customer_phone, shipping_address, city = 'Dhaka', payment_method = 'COD', items = [] } = body;
  if (!customer_name || !customer_email || !customer_phone || !shipping_address) {
    return c.json({ success: false, message: 'Please provide complete delivery details.' }, 400);
  }
  if (!Array.isArray(items) || items.length === 0) {
    return c.json({ success: false, message: 'Your cart is empty.' }, 400);
  }

  const user = c.get('user');
  if (user && user.status === 'blocked') {
    return c.json({ success: false, message: 'আপনার অ্যাকাউন্টটি সাময়িকভাবে স্থগিত বা ব্লক থাকায় অর্ডার সম্পন্ন করা সম্ভব নয়।' }, 403);
  }

  const blocked = await get(
    c.env.DB,
    "SELECT id FROM users WHERE (email = ? OR (phone != '' AND phone = ?)) AND status = 'blocked'",
    [customer_email.toLowerCase().trim(), customer_phone.trim()]
  );
  if (blocked) {
    return c.json({ success: false, message: 'আপনার অ্যাকাউন্ট বা ফোন নম্বরটি স্থগিত তালিকায় থাকায় এই মুহূর্তে অর্ডার সম্পন্ন করা যাচ্ছে না।' }, 403);
  }

  const commissionSetting = await get(c.env.DB, "SELECT value FROM settings WHERE key = 'platform_commission_rate'");
  const defaultCommissionRate = commissionSetting ? parseFloat(commissionSetting.value) : 10.0;

  let subtotal = 0;
  const validatedItems = [];

  for (const item of items) {
    const product = await get(
      c.env.DB,
      `SELECT p.*, v.id AS vendor_id, v.commission_rate AS vendor_commission_rate
       FROM products p JOIN vendors v ON p.vendor_id = v.id
       WHERE p.id = ? AND p.status = 'approved' AND v.status = 'approved'`,
      [item.product_id]
    );
    if (!product) {
      return c.json({ success: false, message: `Product ${item.product_id} is no longer available.` }, 400);
    }

    const qty = Math.max(1, Number(item.quantity) || 1);
    if (product.stock < qty) {
      return c.json({ success: false, message: `দুঃখিত, '${product.title}' পর্যাপ্ত স্টকে নেই। অবশিষ্ট স্টক: ${product.stock} টি।` }, 400);
    }

    const activePrice = product.discount_price && product.discount_price > 0 ? product.discount_price : product.price;
    const lineTotal = activePrice * qty;
    subtotal += lineTotal;

    const commRate = product.vendor_commission_rate || defaultCommissionRate;
    const commAmount = (lineTotal * commRate) / 100;
    const vendorEarnings = lineTotal - commAmount;
    const firstImage = product.images ? JSON.parse(product.images)[0] : '';

    validatedItems.push({
      product_id: product.id,
      vendor_id: product.vendor_id,
      product_title: product.title,
      product_image: firstImage,
      price: activePrice,
      quantity: qty,
      total: lineTotal,
      commission_rate: commRate,
      commission_amount: commAmount,
      vendor_earnings: vendorEarnings
    });
  }

  const couponCode = (body.coupon_code || body.coupon || '').trim().toUpperCase();
  let discount = 0;
  if (couponCode === 'SUNNAH2026' && subtotal >= 1000) discount = Math.min(subtotal, 200.0);
  else if (couponCode === 'BARAKAH10') discount = Math.min(300.0, Math.round(subtotal * 0.1));
  else if (couponCode === 'TECHSUNNAH' && subtotal >= 1500) discount = Math.min(500.0, Math.round(subtotal * 0.15));

  let shippingFee = 60.0;
  if (subtotal >= 2000) shippingFee = 0.0;
  else if (city && city.trim().toLowerCase() !== 'dhaka') shippingFee = 100.0;

  const total = Math.max(0, subtotal + shippingFee - discount);
  const orderId = crypto.randomUUID();
  const orderRand = (crypto.getRandomValues(new Uint32Array(1))[0] % 90000) + 10000;
  const orderNumber = `SNC-2026-${orderRand}`;

  let normalizedPm = 'COD';
  const pmLower = (payment_method || '').toLowerCase();
  if (pmLower === 'bkash') normalizedPm = 'bKash';
  else if (pmLower === 'nagad') normalizedPm = 'Nagad';
  else if (pmLower === 'card') normalizedPm = 'Card';

  const nowIso = new Date().toISOString();
  const timeline = [{ status: 'Order Placed', timestamp: nowIso, time: nowIso, note: 'Customer placed order successfully in Sunnah Circle.' }];
  const paymentStatus = normalizedPm === 'COD' ? 'unpaid' : 'paid';
  if (normalizedPm !== 'COD') {
    timeline.push({ status: 'Payment Confirmed', timestamp: nowIso, time: nowIso, note: `Paid successfully via ${normalizedPm}.` });
  }

  await run(
    c.env.DB,
    `INSERT INTO orders (id, order_number, user_id, customer_name, customer_email, customer_phone, shipping_address, city, payment_method, payment_status, order_status, subtotal, shipping_fee, discount, total, tracking_timeline)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?, ?, ?)`,
    [orderId, orderNumber, user ? user.id : null, customer_name, customer_email, customer_phone, shipping_address, city, normalizedPm, paymentStatus, subtotal, shippingFee, discount, total, JSON.stringify(timeline)]
  );

  for (const vItem of validatedItems) {
    await run(
      c.env.DB,
      `INSERT INTO order_items (id, order_id, product_id, vendor_id, product_title, product_image, price, quantity, total, commission_rate, commission_amount, vendor_earnings, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`,
      [crypto.randomUUID(), orderId, vItem.product_id, vItem.vendor_id, vItem.product_title, vItem.product_image, vItem.price, vItem.quantity, vItem.total, vItem.commission_rate, vItem.commission_amount, vItem.vendor_earnings]
    );
    await run(c.env.DB, 'UPDATE products SET stock = MAX(0, stock - ?) WHERE id = ?', [vItem.quantity, vItem.product_id]);
    await run(c.env.DB, 'UPDATE vendors SET balance = balance + ? WHERE id = ?', [vItem.vendor_earnings, vItem.vendor_id]);
  }

  const createdOrder = await get(c.env.DB, 'SELECT * FROM orders WHERE id = ?', [orderId]);
  return c.json(
    {
      success: true,
      message: 'Order placed successfully!',
      order: { ...createdOrder, tracking_timeline: JSON.parse(createdOrder.tracking_timeline), items: validatedItems }
    },
    201
  );
};

orders.post('/checkout', optionalAuth, handleCreateOrder);
orders.post('/', optionalAuth, handleCreateOrder);

orders.get('/track/:identifier', optionalAuth, async (c) => {
  const identifier = c.req.param('identifier');
  const altIdentifier = identifier.startsWith('SNS-')
    ? identifier.replace('SNS-', 'SNC-')
    : identifier.startsWith('SNC-')
      ? identifier.replace('SNC-', 'SNS-')
      : identifier;

  const order = await get(c.env.DB, 'SELECT * FROM orders WHERE order_number = ? OR order_number = ? OR id = ?', [identifier, altIdentifier, identifier]);
  if (!order) return c.json({ success: false, message: 'Order not found.' }, 404);

  const items = await query(
    c.env.DB,
    'SELECT oi.*, v.store_name FROM order_items oi JOIN vendors v ON oi.vendor_id = v.id WHERE oi.order_id = ?',
    [order.id]
  );

  const user = c.get('user');
  const isOwner = user && order.user_id && user.id === order.user_id;
  const isAdmin = user && user.role === 'admin';
  const isVendorOwner = user && user.role === 'vendor' && user.vendor && items.some((it) => it.vendor_id === user.vendor.id);

  const sanitized = { ...order };
  if (!isAdmin && !isOwner && !isVendorOwner) {
    if (sanitized.customer_phone) {
      const ph = sanitized.customer_phone;
      sanitized.customer_phone = ph.length > 6 ? `${ph.slice(0, 3)}****${ph.slice(-3)}` : '***';
    }
    if (sanitized.customer_email) {
      const parts = sanitized.customer_email.split('@');
      sanitized.customer_email = parts[0].length > 2 ? `${parts[0].slice(0, 2)}***@${parts[1] || ''}` : `*@${parts[1] || ''}`;
    }
    if (sanitized.shipping_address) {
      sanitized.shipping_address = `${sanitized.city || 'ঢাকা'} (গোপনীয়তার স্বার্থে সম্পূর্ণ ঠিকানা সংকুচিত)`;
    }
  }

  return c.json({
    success: true,
    order: { ...sanitized, tracking_timeline: order.tracking_timeline ? JSON.parse(order.tracking_timeline) : [], items }
  });
});

orders.get('/my-orders', authenticate, authorize(['customer', 'vendor', 'admin']), async (c) => {
  const user = c.get('user');
  const rows = await query(c.env.DB, 'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC', [user.id]);
  const populated = await Promise.all(
    rows.map(async (o) => {
      const items = await query(c.env.DB, 'SELECT * FROM order_items WHERE order_id = ?', [o.id]);
      return { ...o, tracking_timeline: o.tracking_timeline ? JSON.parse(o.tracking_timeline) : [], items };
    })
  );
  return c.json({ success: true, orders: populated });
});

orders.get('/vendor/my-orders', authenticate, authorize(['vendor']), async (c) => {
  const vendor = c.get('user').vendor;
  if (!vendor) return c.json({ success: false, message: 'Vendor store required.' }, 403);

  const items = await query(
    c.env.DB,
    `SELECT oi.*, oi.id AS item_id, o.order_number, o.customer_name, o.customer_phone, o.shipping_address,
            o.city, o.payment_method, o.payment_status, o.created_at AS order_date, o.created_at
     FROM order_items oi JOIN orders o ON oi.order_id = o.id
     WHERE oi.vendor_id = ? ORDER BY o.created_at DESC`,
    [vendor.id]
  );
  return c.json({ success: true, orders: items, items });
});

orders.put('/vendor/items/:itemId/status', authenticate, authorize(['vendor']), async (c) => {
  const itemId = c.req.param('itemId');
  const body = await parseSanitizedJson(c);
  if (!body || !body.status) return c.json({ success: false, message: 'Status required.' }, 400);

  const vendor = c.get('user').vendor;
  const item = await get(c.env.DB, 'SELECT * FROM order_items WHERE id = ? AND vendor_id = ?', [itemId, vendor.id]);
  if (!item) return c.json({ success: false, message: 'Order item not found.' }, 404);

  const previousStatus = item.status;
  await run(c.env.DB, 'UPDATE order_items SET status = ? WHERE id = ?', [body.status, itemId]);

  if (body.status === 'cancelled' && previousStatus !== 'cancelled') {
    await run(c.env.DB, 'UPDATE products SET stock = stock + ? WHERE id = ?', [item.quantity, item.product_id]);
    await run(c.env.DB, 'UPDATE vendors SET balance = MAX(0, balance - ?) WHERE id = ?', [item.vendor_earnings, item.vendor_id]);
  } else if (previousStatus === 'cancelled' && body.status !== 'cancelled') {
    await run(c.env.DB, 'UPDATE products SET stock = MAX(0, stock - ?) WHERE id = ?', [item.quantity, item.product_id]);
    await run(c.env.DB, 'UPDATE vendors SET balance = balance + ? WHERE id = ?', [item.vendor_earnings, item.vendor_id]);
  }

  const order = await get(c.env.DB, 'SELECT * FROM orders WHERE id = ?', [item.order_id]);
  if (order) {
    const timeline = order.tracking_timeline ? JSON.parse(order.tracking_timeline) : [];
    const now = new Date().toISOString();
    timeline.push({ status: `Item ${body.status.toUpperCase()}`, timestamp: now, time: now, note: `Merchant ${vendor.store_name} marked item '${item.product_title}' as ${body.status}.` });
    await run(c.env.DB, 'UPDATE orders SET tracking_timeline = ? WHERE id = ?', [JSON.stringify(timeline), order.id]);
  }
  return c.json({ success: true, message: `Item status updated to ${body.status}.` });
});

orders.get('/admin/all', authenticate, authorize(['admin']), async (c) => {
  const status = c.req.query('status');
  const search = c.req.query('search');
  let sql = 'SELECT * FROM orders';
  const cond = [];
  const params = [];

  if (status) {
    cond.push('order_status = ?');
    params.push(status);
  }
  if (search) {
    cond.push('(order_number LIKE ? OR customer_name LIKE ? OR customer_phone LIKE ?)');
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  if (cond.length) sql += ` WHERE ${cond.join(' AND ')}`;
  sql += ' ORDER BY created_at DESC';

  const rows = await query(c.env.DB, sql, params);
  const populated = await Promise.all(
    rows.map(async (o) => {
      const cnt = await get(c.env.DB, 'SELECT COUNT(*) as itemCount FROM order_items WHERE order_id = ?', [o.id]);
      return { ...o, itemCount: cnt ? cnt.itemCount : 0, tracking_timeline: o.tracking_timeline ? JSON.parse(o.tracking_timeline) : [] };
    })
  );
  return c.json({ success: true, orders: populated });
});

export async function handleAdminOrderStatus(c) {
  const id = c.req.param('id');
  const body = await parseSanitizedJson(c);
  if (!body) return c.json({ success: false, message: 'Malformed JSON payload.' }, 400);

  const order_status = body.order_status || body.status;
  const payment_status = body.payment_status;
  const note = body.note;

  const order = await get(c.env.DB, 'SELECT * FROM orders WHERE id = ?', [id]);
  if (!order) return c.json({ success: false, message: 'Order not found.' }, 404);

  if (order_status === 'cancelled' && order.order_status !== 'cancelled') {
    const items = await query(c.env.DB, 'SELECT * FROM order_items WHERE order_id = ?', [id]);
    for (const it of items) {
      if (it.status !== 'cancelled') {
        await run(c.env.DB, 'UPDATE products SET stock = stock + ? WHERE id = ?', [it.quantity, it.product_id]);
        await run(c.env.DB, 'UPDATE vendors SET balance = MAX(0, balance - ?) WHERE id = ?', [it.vendor_earnings, it.vendor_id]);
        await run(c.env.DB, "UPDATE order_items SET status = 'cancelled' WHERE id = ?", [it.id]);
      }
    }
  } else if (order.order_status === 'cancelled' && order_status && order_status !== 'cancelled') {
    const items = await query(c.env.DB, 'SELECT * FROM order_items WHERE order_id = ?', [id]);
    for (const it of items) {
      if (it.status === 'cancelled') {
        await run(c.env.DB, 'UPDATE products SET stock = MAX(0, stock - ?) WHERE id = ?', [it.quantity, it.product_id]);
        await run(c.env.DB, 'UPDATE vendors SET balance = balance + ? WHERE id = ?', [it.vendor_earnings, it.vendor_id]);
        await run(c.env.DB, 'UPDATE order_items SET status = ? WHERE id = ?', [order_status, it.id]);
      }
    }
  }

  const timeline = order.tracking_timeline ? JSON.parse(order.tracking_timeline) : [];
  if (order_status && order_status !== order.order_status) {
    const now = new Date().toISOString();
    timeline.push({ status: order_status.toUpperCase(), timestamp: now, time: now, note: note || `Admin updated order status to ${order_status}.` });
  }

  await run(
    c.env.DB,
    `UPDATE orders SET order_status = COALESCE(?, order_status), payment_status = COALESCE(?, payment_status), tracking_timeline = ? WHERE id = ?`,
    [order_status ?? null, payment_status ?? null, JSON.stringify(timeline), id]
  );
  return c.json({ success: true, message: 'Order status updated successfully.' });
}

orders.put('/admin/:id/status', authenticate, authorize(['admin']), handleAdminOrderStatus);

export default orders;
