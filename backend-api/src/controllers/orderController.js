const { randomUUID: uuidv4 } = require('crypto');
const { query, get, run } = require('../config/db');

// Customer checkout / create order
const createOrder = async (req, res) => {
  try {
    const {
      customer_name,
      customer_email,
      customer_phone,
      shipping_address,
      city = 'Dhaka',
      payment_method = 'COD',
      items = []
    } = req.body;

    if (!customer_name || !customer_email || !customer_phone || !shipping_address) {
      return res.status(400).json({ success: false, message: 'Please provide complete delivery details.' });
    }

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Your cart is empty.' });
    }

    // Verify authenticated user is not blocked
    if (req.user && req.user.status === 'blocked') {
      return res.status(403).json({
        success: false,
        message: 'আপনার অ্যাকাউন্টটি সাময়িকভাবে স্থগিত বা ব্লক থাকায় অর্ডার সম্পন্ন করা সম্ভব নয়।'
      });
    }

    // Check if customer_email or customer_phone belongs to a blocked account in users table
    const blockedCustomer = await get(
      "SELECT id FROM users WHERE (email = ? OR (phone != '' AND phone = ?)) AND status = 'blocked'",
      [customer_email.toLowerCase().trim(), customer_phone.trim()]
    );
    if (blockedCustomer) {
      return res.status(403).json({
        success: false,
        message: 'আপনার অ্যাকাউন্ট বা ফোন নম্বরটি স্থগিত তালিকায় থাকায় এই মুহূর্তে অর্ডার সম্পন্ন করা যাচ্ছে না।'
      });
    }

    // Platform commission setting
    const commissionSetting = await get("SELECT value FROM settings WHERE key = 'platform_commission_rate'");
    const defaultCommissionRate = commissionSetting ? parseFloat(commissionSetting.value) : 10.0;

    let subtotal = 0;
    const validatedItems = [];

    for (const item of items) {
      const product = await get(`
        SELECT p.*, v.id AS vendor_id, v.commission_rate AS vendor_commission_rate
        FROM products p
        JOIN vendors v ON p.vendor_id = v.id
        WHERE p.id = ? AND p.status = 'approved' AND v.status = 'approved'
      `, [item.product_id]);

      if (!product) {
        return res.status(400).json({
          success: false,
          message: `Product ${item.product_id} is no longer available.`
        });
      }

      const qty = Math.max(1, Number(item.quantity) || 1);

      if (product.stock < qty) {
        return res.status(400).json({
          success: false,
          message: `দুঃখিত, '${product.title}' পর্যাপ্ত স্টকে নেই। অবশিষ্ট স্টক: ${product.stock} টি।`
        });
      }

      const activePrice = (product.discount_price && product.discount_price > 0) 
        ? product.discount_price 
        : product.price;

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

    // Server-side Coupon validation & discount calculation (strictly non-tamperable)
    const couponCode = (req.body.coupon_code || req.body.coupon || '').trim().toUpperCase();
    let discount = 0;
    if (couponCode === 'SUNNAH2026') {
      if (subtotal >= 1000) {
        discount = Math.min(subtotal, 200.0);
      }
    } else if (couponCode === 'BARAKAH10') {
      discount = Math.min(300.0, Math.round(subtotal * 0.10));
    } else if (couponCode === 'TECHSUNNAH') {
      if (subtotal >= 1500) {
        discount = Math.min(500.0, Math.round(subtotal * 0.15));
      }
    }

    // Strict server-side dynamic shipping fee calculation (ignores tampered client shipping_fee)
    let shipping_fee = 60.0;
    if (subtotal >= 2000) {
      shipping_fee = 0.0; // Free delivery threshold
    } else if (city && city.trim().toLowerCase() !== 'dhaka') {
      shipping_fee = 100.0; // Outside Dhaka standard
    } else {
      shipping_fee = 60.0; // Dhaka standard
    }

    const total = Math.max(0, subtotal + shipping_fee - discount);
    const orderId = uuidv4();
    const orderNumber = 'SNC-2026-' + Math.floor(10000 + Math.random() * 90000);

    // Normalize payment method to match SQLite CHECK constraint ('COD', 'bKash', 'Nagad', 'Card')
    let normalizedPaymentMethod = 'COD';
    if (payment_method) {
      const pmLower = payment_method.toLowerCase();
      if (pmLower === 'bkash') normalizedPaymentMethod = 'bKash';
      else if (pmLower === 'nagad') normalizedPaymentMethod = 'Nagad';
      else if (pmLower === 'card') normalizedPaymentMethod = 'Card';
      else normalizedPaymentMethod = 'COD';
    }

    const nowIso = new Date().toISOString();
    const initialTimeline = [
      { 
        status: 'Order Placed', 
        timestamp: nowIso, 
        time: nowIso, 
        note: 'Customer placed order successfully in Sunnah Circle.' 
      }
    ];

    const paymentStatus = (normalizedPaymentMethod === 'COD') ? 'unpaid' : 'paid';
    if (normalizedPaymentMethod !== 'COD') {
      initialTimeline.push({
        status: 'Payment Confirmed',
        timestamp: nowIso,
        time: nowIso,
        note: `Paid successfully via ${normalizedPaymentMethod}.`
      });
    }

    const userId = req.user ? req.user.id : null;

    await run(`
      INSERT INTO orders (
        id, order_number, user_id, customer_name, customer_email, customer_phone,
        shipping_address, city, payment_method, payment_status, order_status,
        subtotal, shipping_fee, discount, total, tracking_timeline
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?, ?, ?)
    `, [
      orderId,
      orderNumber,
      userId,
      customer_name,
      customer_email,
      customer_phone,
      shipping_address,
      city,
      normalizedPaymentMethod,
      paymentStatus,
      subtotal,
      shipping_fee,
      discount,
      total,
      JSON.stringify(initialTimeline)
    ]);

    // Insert order items & update vendor balances
    for (const vItem of validatedItems) {
      const itemId = uuidv4();
      await run(`
        INSERT INTO order_items (
          id, order_id, product_id, vendor_id, product_title, product_image,
          price, quantity, total, commission_rate, commission_amount, vendor_earnings, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
      `, [
        itemId,
        orderId,
        vItem.product_id,
        vItem.vendor_id,
        vItem.product_title,
        vItem.product_image,
        vItem.price,
        vItem.quantity,
        vItem.total,
        vItem.commission_rate,
        vItem.commission_amount,
        vItem.vendor_earnings
      ]);

      // Reduce product stock
      await run('UPDATE products SET stock = MAX(0, stock - ?) WHERE id = ?', [vItem.quantity, vItem.product_id]);

      // Credit vendor balance
      await run('UPDATE vendors SET balance = balance + ? WHERE id = ?', [vItem.vendor_earnings, vItem.vendor_id]);
    }

    const createdOrder = await get('SELECT * FROM orders WHERE id = ?', [orderId]);

    res.status(201).json({
      success: true,
      message: 'Order placed successfully!',
      order: {
        ...createdOrder,
        tracking_timeline: JSON.parse(createdOrder.tracking_timeline),
        items: validatedItems
      }
    });
  } catch (error) {
    console.error('createOrder error:', error);
    res.status(500).json({ success: false, message: 'Failed to create order.', error: error.message });
  }
};

// Customer view their own orders
const getMyOrders = async (req, res) => {
  try {
    const orders = await query(`
      SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC
    `, [req.user.id]);

    const populatedOrders = await Promise.all(orders.map(async (o) => {
      const items = await query('SELECT * FROM order_items WHERE order_id = ?', [o.id]);
      return {
        ...o,
        tracking_timeline: o.tracking_timeline ? JSON.parse(o.tracking_timeline) : [],
        items
      };
    }));

    res.json({ success: true, orders: populatedOrders });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch your orders.' });
  }
};

// Order tracking / details by order number or id
const getOrderDetails = async (req, res) => {
  try {
    const { identifier } = req.params;
    const altIdentifier = identifier.startsWith('SNS-')
      ? identifier.replace('SNS-', 'SNC-')
      : (identifier.startsWith('SNC-') ? identifier.replace('SNC-', 'SNS-') : identifier);
    const order = await get(`
      SELECT * FROM orders WHERE order_number = ? OR order_number = ? OR id = ?
    `, [identifier, altIdentifier, identifier]);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    const items = await query(`
      SELECT oi.*, v.store_name 
      FROM order_items oi
      JOIN vendors v ON oi.vendor_id = v.id
      WHERE oi.order_id = ?
    `, [order.id]);

    // Check authorization for viewing sensitive PII (customer phone, address, email)
    const isOwner = req.user && order.user_id && req.user.id === order.user_id;
    const isAdmin = req.user && req.user.role === 'admin';
    const isVendorOwner = req.user && req.user.role === 'vendor' && req.user.vendor && items.some(it => it.vendor_id === req.user.vendor.id);

    let sanitizedOrder = { ...order };
    if (!isAdmin && !isOwner && !isVendorOwner) {
      // Mask customer PII to prevent IDOR / enumeration harvesting on public tracking
      if (sanitizedOrder.customer_phone) {
        const ph = sanitizedOrder.customer_phone;
        sanitizedOrder.customer_phone = ph.length > 6 ? ph.slice(0, 3) + '****' + ph.slice(-3) : '***';
      }
      if (sanitizedOrder.customer_email) {
        const parts = sanitizedOrder.customer_email.split('@');
        sanitizedOrder.customer_email = parts[0].length > 2 
          ? parts[0].slice(0, 2) + '***@' + (parts[1] || '') 
          : '*@' + (parts[1] || '');
      }
      if (sanitizedOrder.shipping_address) {
        sanitizedOrder.shipping_address = `${sanitizedOrder.city || 'ঢাকা'} (গোপনীয়তার স্বার্থে সম্পূর্ণ ঠিকানা সংকুচিত)`;
      }
    }

    res.json({
      success: true,
      order: {
        ...sanitizedOrder,
        tracking_timeline: order.tracking_timeline ? JSON.parse(order.tracking_timeline) : [],
        items
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to retrieve order details.' });
  }
};

// Vendor views items ordered from their store
const getVendorOrders = async (req, res) => {
  try {
    const vendor = req.user.vendor;
    if (!vendor) return res.status(403).json({ success: false, message: 'Vendor store required.' });

    const items = await query(`
      SELECT oi.*, oi.id AS item_id, o.order_number, o.customer_name, o.customer_phone, o.shipping_address, 
             o.city, o.payment_method, o.payment_status, o.created_at AS order_date, o.created_at
      FROM order_items oi
      JOIN orders o ON oi.order_id = o.id
      WHERE oi.vendor_id = ?
      ORDER BY o.created_at DESC
    `, [vendor.id]);

    res.json({ success: true, orders: items, items });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to retrieve vendor orders.' });
  }
};

// Vendor updates fulfillment status of their item
const updateVendorItemStatus = async (req, res) => {
  try {
    const { itemId } = req.params;
    const { status } = req.body; // 'processing', 'shipped', 'delivered', 'cancelled'
    const vendor = req.user.vendor;

    const item = await get('SELECT * FROM order_items WHERE id = ? AND vendor_id = ?', [itemId, vendor.id]);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Order item not found.' });
    }

    const previousStatus = item.status;
    await run('UPDATE order_items SET status = ? WHERE id = ?', [status, itemId]);

    // If item was cancelled, restore stock and deduct vendor earnings
    if (status === 'cancelled' && previousStatus !== 'cancelled') {
      await run('UPDATE products SET stock = stock + ? WHERE id = ?', [item.quantity, item.product_id]);
      await run('UPDATE vendors SET balance = MAX(0, balance - ?) WHERE id = ?', [item.vendor_earnings, item.vendor_id]);
    } else if (previousStatus === 'cancelled' && status !== 'cancelled') {
      // Re-deduct stock if reactivated from cancelled
      await run('UPDATE products SET stock = MAX(0, stock - ?) WHERE id = ?', [item.quantity, item.product_id]);
      await run('UPDATE vendors SET balance = balance + ? WHERE id = ?', [item.vendor_earnings, item.vendor_id]);
    }

    // Update parent order tracking timeline
    const order = await get('SELECT * FROM orders WHERE id = ?', [item.order_id]);
    if (order) {
      const timeline = order.tracking_timeline ? JSON.parse(order.tracking_timeline) : [];
      const now = new Date().toISOString();
      timeline.push({
        status: `Item ${status.toUpperCase()}`,
        timestamp: now,
        time: now,
        note: `Merchant ${vendor.store_name} marked item '${item.product_title}' as ${status}.`
      });

      await run('UPDATE orders SET tracking_timeline = ? WHERE id = ?', [JSON.stringify(timeline), order.id]);
    }

    res.json({ success: true, message: `Item status updated to ${status}.` });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update order item.' });
  }
};

// Admin views all orders
const getAllOrders = async (req, res) => {
  try {
    const { status, search } = req.query;
    let sql = 'SELECT * FROM orders';
    let params = [];

    let conditions = [];
    if (status) {
      conditions.push('order_status = ?');
      params.push(status);
    }
    if (search) {
      conditions.push('(order_number LIKE ? OR customer_name LIKE ? OR customer_phone LIKE ?)');
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    if (conditions.length > 0) {
      sql += ' WHERE ' + conditions.join(' AND ');
    }
    sql += ' ORDER BY created_at DESC';

    const orders = await query(sql, params);

    const populated = await Promise.all(orders.map(async (o) => {
      const count = await get('SELECT COUNT(*) as itemCount FROM order_items WHERE order_id = ?', [o.id]);
      return {
        ...o,
        itemCount: count ? count.itemCount : 0,
        tracking_timeline: o.tracking_timeline ? JSON.parse(o.tracking_timeline) : []
      };
    }));

    res.json({ success: true, orders: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to retrieve all orders.' });
  }
};

// Admin updates overall order status
const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const order_status = req.body.order_status || req.body.status;
    const payment_status = req.body.payment_status;
    const note = req.body.note;

    const order = await get('SELECT * FROM orders WHERE id = ?', [id]);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found.' });

    // Handle cancellation stock restoration and balance rollback
    if (order_status === 'cancelled' && order.order_status !== 'cancelled') {
      const items = await query('SELECT * FROM order_items WHERE order_id = ?', [id]);
      for (const it of items) {
        if (it.status !== 'cancelled') {
          await run('UPDATE products SET stock = stock + ? WHERE id = ?', [it.quantity, it.product_id]);
          await run('UPDATE vendors SET balance = MAX(0, balance - ?) WHERE id = ?', [it.vendor_earnings, it.vendor_id]);
          await run('UPDATE order_items SET status = "cancelled" WHERE id = ?', [it.id]);
        }
      }
    } else if (order.order_status === 'cancelled' && order_status && order_status !== 'cancelled') {
      // Re-activating previously cancelled order: re-deduct stock and re-credit vendor balance
      const items = await query('SELECT * FROM order_items WHERE order_id = ?', [id]);
      for (const it of items) {
        if (it.status === 'cancelled') {
          await run('UPDATE products SET stock = MAX(0, stock - ?) WHERE id = ?', [it.quantity, it.product_id]);
          await run('UPDATE vendors SET balance = balance + ? WHERE id = ?', [it.vendor_earnings, it.vendor_id]);
          await run('UPDATE order_items SET status = ? WHERE id = ?', [order_status, it.id]);
        }
      }
    }

    const timeline = order.tracking_timeline ? JSON.parse(order.tracking_timeline) : [];
    if (order_status && order_status !== order.order_status) {
      const now = new Date().toISOString();
      timeline.push({
        status: order_status.toUpperCase(),
        timestamp: now,
        time: now,
        note: note || `Admin updated order status to ${order_status}.`
      });
    }

    await run(`
      UPDATE orders SET
        order_status = COALESCE(?, order_status),
        payment_status = COALESCE(?, payment_status),
        tracking_timeline = ?
      WHERE id = ?
    `, [order_status, payment_status, JSON.stringify(timeline), id]);

    res.json({ success: true, message: 'Order status updated successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update order status.' });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderDetails,
  getVendorOrders,
  updateVendorItemStatus,
  getAllOrders,
  updateOrderStatus
};
