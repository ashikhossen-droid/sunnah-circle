import { Hono } from 'hono';
import { query, get, run } from '../db.js';
import { parseSanitizedJson } from '../security.js';
import { authenticate, authorize, optionalAuth } from '../middleware.js';

function parseImages(raw) {
  try {
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export const categoriesRouter = new Hono();

categoriesRouter.get('/', async (c) => {
  const categories = await query(
    c.env.DB,
    `SELECT c.*, COUNT(p.id) AS product_count
     FROM categories c
     LEFT JOIN products p ON p.category_id = c.id AND p.status = 'approved'
     GROUP BY c.id
     ORDER BY c.featured DESC, c.name ASC`
  );
  return c.json({ success: true, categories });
});

categoriesRouter.post('/', authenticate, authorize(['admin']), async (c) => {
  const body = await parseSanitizedJson(c);
  if (!body || !body.name) return c.json({ success: false, message: 'Category name is required.' }, 400);

  const baseSlug = body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  const slug = baseSlug || `cat-${Date.now().toString(36)}`;
  const id = crypto.randomUUID();
  await run(
    c.env.DB,
    `INSERT INTO categories (id, name, slug, icon, image, description, featured) VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [id, body.name, slug, body.icon || 'Layers', body.image || '', body.description || '', body.featured ? 1 : 0]
  );
  const category = await get(c.env.DB, 'SELECT * FROM categories WHERE id = ?', [id]);
  return c.json({ success: true, message: 'Category created successfully!', category }, 201);
});

categoriesRouter.put('/:id', authenticate, authorize(['admin']), async (c) => {
  const id = c.req.param('id');
  const body = await parseSanitizedJson(c);
  if (!body) return c.json({ success: false, message: 'Malformed JSON payload.' }, 400);

  await run(
    c.env.DB,
    `UPDATE categories SET
       name = COALESCE(?, name),
       icon = COALESCE(?, icon),
       image = COALESCE(?, image),
       description = COALESCE(?, description),
       featured = COALESCE(?, featured)
     WHERE id = ?`,
    [body.name ?? null, body.icon ?? null, body.image ?? null, body.description ?? null, body.featured ?? null, id]
  );
  const category = await get(c.env.DB, 'SELECT * FROM categories WHERE id = ?', [id]);
  return c.json({ success: true, message: 'Category updated successfully!', category });
});

categoriesRouter.delete('/:id', authenticate, authorize(['admin']), async (c) => {
  await run(c.env.DB, 'DELETE FROM categories WHERE id = ?', [c.req.param('id')]);
  return c.json({ success: true, message: 'Category deleted successfully!' });
});

export const productsRouter = new Hono();

productsRouter.get('/', async (c) => {
  const category = c.req.query('category');
  const search = c.req.query('search');
  const vendor_id = c.req.query('vendor_id');
  const is_flash_sale = c.req.query('is_flash_sale');
  const min_price = c.req.query('min_price');
  const max_price = c.req.query('max_price');
  const sort = c.req.query('sort') || 'newest';
  const page = c.req.query('page') || '1';
  const limit = c.req.query('limit') || '250';

  const parsedLimit = limit === 'all' ? 500 : Math.min(300, Math.max(1, Number(limit) || 250));
  const parsedPage = Math.max(1, Number(page) || 1);
  const offset = (parsedPage - 1) * parsedLimit;

  const conditions = ["p.status = 'approved'", "v.status = 'approved'"];
  const params = [];

  if (category) {
    conditions.push('(c.slug = ? OR c.id = ?)');
    params.push(category, category);
  }
  if (search) {
    conditions.push('(p.title LIKE ? OR p.description LIKE ?)');
    params.push(`%${search}%`, `%${search}%`);
  }
  if (vendor_id) {
    conditions.push('p.vendor_id = ?');
    params.push(vendor_id);
  }
  if (is_flash_sale === '1' || is_flash_sale === 'true') {
    conditions.push('p.is_flash_sale = 1');
  }
  if (min_price) {
    conditions.push('p.price >= ?');
    params.push(Number(min_price));
  }
  if (max_price) {
    conditions.push('p.price <= ?');
    params.push(Number(max_price));
  }

  let orderBy = 'p.created_at DESC';
  if (sort === 'price_asc') orderBy = 'COALESCE(p.discount_price, p.price) ASC';
  if (sort === 'price_desc') orderBy = 'COALESCE(p.discount_price, p.price) DESC';
  if (sort === 'rating') orderBy = 'p.rating DESC';
  if (sort === 'discount') orderBy = 'p.flash_discount_percent DESC';

  const whereClause = `WHERE ${conditions.join(' AND ')}`;
  const countResult = await get(
    c.env.DB,
    `SELECT COUNT(*) as total FROM products p JOIN categories c ON p.category_id = c.id JOIN vendors v ON p.vendor_id = v.id ${whereClause}`,
    params
  );
  const total = countResult ? countResult.total : 0;

  const rows = await query(
    c.env.DB,
    `SELECT p.*, c.name AS category_name, c.slug AS category_slug,
            v.store_name AS store_name, v.store_name AS vendor_name, v.store_slug AS vendor_slug, v.logo AS vendor_logo
     FROM products p
     JOIN categories c ON p.category_id = c.id
     JOIN vendors v ON p.vendor_id = v.id
     ${whereClause}
     ORDER BY ${orderBy}
     LIMIT ? OFFSET ?`,
    [...params, parsedLimit, offset]
  );

  return c.json({
    success: true,
    total,
    page: parsedPage,
    limit: parsedLimit,
    totalPages: Math.ceil(total / parsedLimit),
    products: rows.map((p) => ({ ...p, images: parseImages(p.images) }))
  });
});

productsRouter.get('/flash-deals', async (c) => {
  const rows = await query(
    c.env.DB,
    `SELECT p.*, c.name AS category_name, v.store_name AS store_name, v.store_name AS vendor_name, v.store_slug AS vendor_slug
     FROM products p
     JOIN categories c ON p.category_id = c.id
     JOIN vendors v ON p.vendor_id = v.id
     WHERE p.status = 'approved' AND v.status = 'approved' AND p.is_flash_sale = 1
     ORDER BY p.flash_discount_percent DESC
     LIMIT 12`
  );
  const parsed = rows.map((p) => ({ ...p, images: parseImages(p.images) }));
  return c.json({
    success: true,
    products: parsed,
    flash_deals: parsed,
    ends_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
  });
});

productsRouter.get('/details/:slug', async (c) => {
  const slug = c.req.param('slug');
  const product = await get(
    c.env.DB,
    `SELECT p.*, c.name AS category_name, c.slug AS category_slug,
            v.id AS vendor_id, v.store_name, v.store_slug, v.logo AS vendor_logo, v.banner AS vendor_banner, v.description AS vendor_description
     FROM products p
     JOIN categories c ON p.category_id = c.id
     JOIN vendors v ON p.vendor_id = v.id
     WHERE p.slug = ? OR p.id = ?`,
    [slug, slug]
  );
  if (!product) return c.json({ success: false, message: 'Product not found.' }, 404);

  const reviews = await query(
    c.env.DB,
    'SELECT * FROM reviews WHERE product_id = ? ORDER BY created_at DESC LIMIT 20',
    [product.id]
  );
  const related = await query(
    c.env.DB,
    `SELECT p.*, v.store_name FROM products p JOIN vendors v ON p.vendor_id = v.id
     WHERE p.category_id = ? AND p.id != ? AND p.status = 'approved' AND v.status = 'approved' LIMIT 4`,
    [product.category_id, product.id]
  );

  return c.json({
    success: true,
    product: {
      ...product,
      images: parseImages(product.images),
      reviews,
      related: related.map((rp) => ({ ...rp, images: parseImages(rp.images) }))
    }
  });
});

productsRouter.post('/:id/reviews', optionalAuth, async (c) => {
  const id = c.req.param('id');
  const body = await parseSanitizedJson(c);
  if (!body) return c.json({ success: false, message: 'Malformed JSON payload.' }, 400);

  const { rating, comment, user_name } = body;
  const user = c.get('user');
  if (!comment || !comment.trim()) {
    return c.json({ success: false, message: 'Rating and comment are required.' }, 400);
  }

  let parsedRating = parseInt(rating, 10);
  if (isNaN(parsedRating) || parsedRating < 1 || parsedRating > 5) parsedRating = 5;

  const product = await get(c.env.DB, 'SELECT * FROM products WHERE id = ?', [id]);
  if (!product) return c.json({ success: false, message: 'Product not found.' }, 404);

  const reviewId = crypto.randomUUID();
  const reviewerName = user?.name || user_name || 'Verified Customer';

  await run(
    c.env.DB,
    'INSERT INTO reviews (id, product_id, user_id, user_name, rating, comment) VALUES (?, ?, ?, ?, ?, ?)',
    [reviewId, id, user?.id || null, reviewerName, parsedRating, comment.trim()]
  );

  const stats = await get(
    c.env.DB,
    'SELECT COUNT(*) as review_count, AVG(rating) as avg_rating FROM reviews WHERE product_id = ?',
    [id]
  );
  const newRating = stats?.avg_rating ? Number(Number(stats.avg_rating).toFixed(1)) : 5.0;
  const newCount = stats?.review_count || 1;
  await run(c.env.DB, 'UPDATE products SET rating = ?, review_count = ? WHERE id = ?', [newRating, newCount, id]);

  return c.json(
    {
      success: true,
      message: 'Review submitted successfully!',
      review: {
        id: reviewId,
        product_id: id,
        user_name: reviewerName,
        rating: parsedRating,
        comment: comment.trim(),
        created_at: new Date().toISOString()
      },
      newRating,
      newCount
    },
    201
  );
});

productsRouter.get('/vendor/my-products', authenticate, authorize(['vendor']), async (c) => {
  const vendor = c.get('user').vendor;
  if (!vendor) return c.json({ success: false, message: 'Vendor store required.' }, 403);

  const rows = await query(
    c.env.DB,
    `SELECT p.*, c.name AS category_name FROM products p JOIN categories c ON p.category_id = c.id
     WHERE p.vendor_id = ? ORDER BY p.created_at DESC`,
    [vendor.id]
  );
  return c.json({ success: true, products: rows.map((p) => ({ ...p, images: parseImages(p.images) })) });
});

productsRouter.post('/vendor', authenticate, authorize(['vendor']), async (c) => {
  const vendor = c.get('user').vendor;
  if (!vendor) return c.json({ success: false, message: 'Vendor store required.' }, 403);
  if (vendor.status !== 'approved') {
    return c.json({ success: false, message: 'আপনার ভেন্ডর স্টোরটি এখনও অ্যাডমিন দ্বারা অনুমোদিত হয়নি বা স্থগিত রয়েছে।' }, 403);
  }

  const body = await parseSanitizedJson(c);
  if (!body || !body.title || !body.category_id || !body.price) {
    return c.json({ success: false, message: 'Title, category, and price are required.' }, 400);
  }

  const id = crypto.randomUUID();
  const baseSlug = body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  const randCode = (crypto.getRandomValues(new Uint32Array(1))[0] % 9000) + 1000;
  const slug = `${baseSlug || 'item'}-${randCode}`;
  const imagesJson = Array.isArray(body.images) && body.images.length > 0
    ? JSON.stringify(body.images)
    : JSON.stringify(['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80']);

  await run(
    c.env.DB,
    `INSERT INTO products (id, vendor_id, category_id, title, slug, description, price, discount_price, stock, sku, images, status, is_flash_sale, flash_discount_percent)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)`,
    [
      id,
      vendor.id,
      body.category_id,
      body.title,
      slug,
      body.description || '',
      Number(body.price),
      body.discount_price ? Number(body.discount_price) : null,
      body.stock ? Number(body.stock) : 10,
      body.sku || `SKU-${Date.now().toString().slice(-6)}`,
      imagesJson,
      body.is_flash_sale ? 1 : 0,
      body.flash_discount_percent ? Number(body.flash_discount_percent) : 0
    ]
  );

  const created = await get(c.env.DB, 'SELECT * FROM products WHERE id = ?', [id]);
  return c.json(
    {
      success: true,
      message: 'Product submitted successfully! It is pending admin review.',
      product: { ...created, images: parseImages(created.images) }
    },
    201
  );
});

productsRouter.put('/vendor/:id', authenticate, authorize(['vendor', 'admin']), async (c) => {
  const id = c.req.param('id');
  const user = c.get('user');
  const product = await get(c.env.DB, 'SELECT * FROM products WHERE id = ?', [id]);
  if (!product) return c.json({ success: false, message: 'Product not found.' }, 404);

  if (user.role !== 'admin') {
    if (!user.vendor || user.vendor.status !== 'approved' || product.vendor_id !== user.vendor.id) {
      return c.json({ success: false, message: 'আপনার এই পণ্যটি সম্পাদনা করার অনুমতি নেই অথবা আপনার স্টোরটি অনুমোদিত নয়।' }, 403);
    }
  }

  const body = await parseSanitizedJson(c);
  if (!body) return c.json({ success: false, message: 'Malformed JSON payload.' }, 400);

  const imagesJson = body.images ? JSON.stringify(body.images) : product.images;
  const finalDiscountPrice = body.discount_price !== undefined
    ? (body.discount_price === null || body.discount_price === '' || Number(body.discount_price) <= 0 ? null : Number(body.discount_price))
    : product.discount_price;

  await run(
    c.env.DB,
    `UPDATE products SET
       title = COALESCE(?, title),
       category_id = COALESCE(?, category_id),
       description = COALESCE(?, description),
       price = COALESCE(?, price),
       discount_price = ?,
       stock = COALESCE(?, stock),
       sku = COALESCE(?, sku),
       images = COALESCE(?, images),
       is_flash_sale = COALESCE(?, is_flash_sale),
       flash_discount_percent = COALESCE(?, flash_discount_percent)
     WHERE id = ?`,
    [
      body.title ?? null,
      body.category_id ?? null,
      body.description ?? null,
      body.price !== undefined ? Number(body.price) : null,
      finalDiscountPrice,
      body.stock !== undefined ? Number(body.stock) : null,
      body.sku ?? null,
      imagesJson,
      body.is_flash_sale !== undefined ? (body.is_flash_sale ? 1 : 0) : null,
      body.flash_discount_percent !== undefined ? Number(body.flash_discount_percent) : null,
      id
    ]
  );

  const updated = await get(c.env.DB, 'SELECT * FROM products WHERE id = ?', [id]);
  return c.json({ success: true, message: 'Product updated successfully!', product: { ...updated, images: parseImages(updated.images) } });
});

productsRouter.delete('/vendor/:id', authenticate, authorize(['vendor', 'admin']), async (c) => {
  const id = c.req.param('id');
  const user = c.get('user');
  const product = await get(c.env.DB, 'SELECT * FROM products WHERE id = ?', [id]);
  if (!product) return c.json({ success: false, message: 'Product not found.' }, 404);

  if (user.role !== 'admin') {
    if (!user.vendor || user.vendor.status !== 'approved' || product.vendor_id !== user.vendor.id) {
      return c.json({ success: false, message: 'আপনার এই পণ্যটি মুছে ফেলার অনুমতি নেই।' }, 403);
    }
  }
  await run(c.env.DB, 'DELETE FROM products WHERE id = ?', [id]);
  return c.json({ success: true, message: 'Product deleted successfully.' });
});

productsRouter.get('/admin/all', authenticate, authorize(['admin']), async (c) => {
  const status = c.req.query('status');
  let sql = `SELECT p.*, c.name AS category_name, v.store_name, v.id as vendor_id
             FROM products p JOIN categories c ON p.category_id = c.id JOIN vendors v ON p.vendor_id = v.id`;
  const params = [];
  if (status) {
    sql += ' WHERE p.status = ?';
    params.push(status);
  }
  sql += ' ORDER BY p.created_at DESC';
  const rows = await query(c.env.DB, sql, params);
  return c.json({ success: true, products: rows.map((p) => ({ ...p, images: parseImages(p.images) })) });
});

productsRouter.put('/admin/approve/:id', authenticate, authorize(['admin']), async (c) => {
  const body = await parseSanitizedJson(c);
  if (!body || !['approved', 'rejected', 'pending'].includes(body.status)) {
    return c.json({ success: false, message: 'Invalid status. Choose approved or rejected.' }, 400);
  }
  await run(c.env.DB, 'UPDATE products SET status = ? WHERE id = ?', [body.status, c.req.param('id')]);
  return c.json({ success: true, message: `Product status updated to ${body.status}.` });
});
