const { randomUUID: uuidv4 } = require('crypto');
const { query, get, run } = require('../config/db');

// Public catalog search & filtering
const getProducts = async (req, res) => {
  try {
    const {
      category,
      search,
      vendor_id,
      is_flash_sale,
      min_price,
      max_price,
      sort = 'newest',
      page = 1,
      limit = 250
    } = req.query;

    const parsedLimit = limit === 'all' ? 500 : Math.min(300, Math.max(1, Number(limit) || 250));
    const parsedPage = Math.max(1, Number(page) || 1);
    const offset = (parsedPage - 1) * parsedLimit;

    let conditions = ["p.status = 'approved'", "v.status = 'approved'"];
    let params = [];

    if (category) {
      conditions.push("(c.slug = ? OR c.id = ?)");
      params.push(category, category);
    }

    if (search) {
      conditions.push("(p.title LIKE ? OR p.description LIKE ?)");
      params.push(`%${search}%`, `%${search}%`);
    }

    if (vendor_id) {
      conditions.push("p.vendor_id = ?");
      params.push(vendor_id);
    }

    if (is_flash_sale === '1' || is_flash_sale === 'true') {
      conditions.push("p.is_flash_sale = 1");
    }

    if (min_price) {
      conditions.push("p.price >= ?");
      params.push(Number(min_price));
    }

    if (max_price) {
      conditions.push("p.price <= ?");
      params.push(Number(max_price));
    }

    let orderBy = "p.created_at DESC";
    if (sort === 'price_asc') orderBy = "COALESCE(p.discount_price, p.price) ASC";
    if (sort === 'price_desc') orderBy = "COALESCE(p.discount_price, p.price) DESC";
    if (sort === 'rating') orderBy = "p.rating DESC";
    if (sort === 'discount') orderBy = "p.flash_discount_percent DESC";

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const countResult = await get(
      `SELECT COUNT(*) as total 
       FROM products p 
       JOIN categories c ON p.category_id = c.id
       JOIN vendors v ON p.vendor_id = v.id
       ${whereClause}`,
      params
    );

    const total = countResult ? countResult.total : 0;

    const sql = `
      SELECT p.*, 
             c.name AS category_name, c.slug AS category_slug,
             v.store_name AS store_name, v.store_name AS vendor_name, v.store_slug AS vendor_slug, v.logo AS vendor_logo
      FROM products p
      JOIN categories c ON p.category_id = c.id
      JOIN vendors v ON p.vendor_id = v.id
      ${whereClause}
      ORDER BY ${orderBy}
      LIMIT ? OFFSET ?
    `;

    const products = await query(sql, [...params, parsedLimit, offset]);

    // Parse image JSON safely
    const parsedProducts = products.map(p => {
      let images = [];
      try {
        images = p.images ? JSON.parse(p.images) : [];
      } catch {
        images = [];
      }
      return {
        ...p,
        images
      };
    });

    res.json({
      success: true,
      total,
      page: parsedPage,
      limit: parsedLimit,
      totalPages: Math.ceil(total / parsedLimit),
      products: parsedProducts
    });
  } catch (error) {
    console.error('getProducts error:', error);
    res.status(500).json({ success: false, message: 'Failed to retrieve products.', error: error.message });
  }
};

// Flash sales deals
const getFlashDeals = async (req, res) => {
  try {
    const products = await query(`
      SELECT p.*, 
             c.name AS category_name,
             v.store_name AS store_name, v.store_name AS vendor_name, v.store_slug AS vendor_slug
      FROM products p
      JOIN categories c ON p.category_id = c.id
      JOIN vendors v ON p.vendor_id = v.id
      WHERE p.status = 'approved' AND v.status = 'approved' AND p.is_flash_sale = 1
      ORDER BY p.flash_discount_percent DESC
      LIMIT 12
    `);

    const parsed = products.map(p => ({
      ...p,
      images: p.images ? JSON.parse(p.images) : []
    }));

    res.json({
      success: true,
      products: parsed,
      flash_deals: parsed,
      ends_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24hr rolling timer
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch flash deals.' });
  }
};

// Get single product by slug or id
const getProductBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const product = await get(`
      SELECT p.*, 
             c.name AS category_name, c.slug AS category_slug,
             v.id AS vendor_id, v.store_name, v.store_slug, v.logo AS vendor_logo, v.banner AS vendor_banner, v.description AS vendor_description
      FROM products p
      JOIN categories c ON p.category_id = c.id
      JOIN vendors v ON p.vendor_id = v.id
      WHERE p.slug = ? OR p.id = ?
    `, [slug, slug]);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    const reviews = await query(`
      SELECT * FROM reviews WHERE product_id = ? ORDER BY created_at DESC LIMIT 20
    `, [product.id]);

    const relatedProducts = await query(`
      SELECT p.*, v.store_name 
      FROM products p 
      JOIN vendors v ON p.vendor_id = v.id
      WHERE p.category_id = ? AND p.id != ? AND p.status = 'approved' AND v.status = 'approved'
      LIMIT 4
    `, [product.category_id, product.id]);

    res.json({
      success: true,
      product: {
        ...product,
        images: product.images ? JSON.parse(product.images) : [],
        reviews,
        related: relatedProducts.map(rp => ({ ...rp, images: rp.images ? JSON.parse(rp.images) : [] }))
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to retrieve product details.' });
  }
};

// Vendor creates product (Requires Admin Approval)
const createProduct = async (req, res) => {
  try {
    const vendor = req.user.vendor;
    if (!vendor) {
      return res.status(403).json({ success: false, message: 'Vendor store required.' });
    }

    if (vendor.status !== 'approved') {
      return res.status(403).json({
        success: false,
        message: 'আপনার ভেন্ডর স্টোরটি এখনও অ্যাডমিন দ্বারা অনুমোদিত হয়নি বা স্থগিত রয়েছে।'
      });
    }

    const {
      title,
      category_id,
      description,
      price,
      discount_price,
      stock,
      sku,
      images,
      is_flash_sale = 0,
      flash_discount_percent = 0
    } = req.body;

    if (!title || !category_id || !price) {
      return res.status(400).json({ success: false, message: 'Title, category, and price are required.' });
    }

    const id = uuidv4();
    const baseSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const slug = `${baseSlug}-${Math.floor(1000 + Math.random() * 9000)}`;

    const imagesJson = Array.isArray(images) && images.length > 0 
      ? JSON.stringify(images) 
      : JSON.stringify(['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80']);

    await run(`
      INSERT INTO products (
        id, vendor_id, category_id, title, slug, description,
        price, discount_price, stock, sku, images, status,
        is_flash_sale, flash_discount_percent
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)
    `, [
      id,
      vendor.id,
      category_id,
      title,
      slug,
      description || '',
      Number(price),
      discount_price ? Number(discount_price) : null,
      stock ? Number(stock) : 10,
      sku || `SKU-${Math.floor(100000 + Math.random() * 900000)}`,
      imagesJson,
      is_flash_sale ? 1 : 0,
      flash_discount_percent ? Number(flash_discount_percent) : 0
    ]);

    const created = await get('SELECT * FROM products WHERE id = ?', [id]);
    res.status(201).json({
      success: true,
      message: 'Product submitted successfully! It is pending admin review.',
      product: { ...created, images: JSON.parse(created.images) }
    });
  } catch (error) {
    console.error('createProduct error:', error);
    res.status(500).json({ success: false, message: 'Failed to create product.', error: error.message });
  }
};

// Vendor updates product
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const vendor = req.user.vendor;

    const product = await get('SELECT * FROM products WHERE id = ?', [id]);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    // Only owner vendor or admin can update
    if (req.user.role !== 'admin') {
      if (!vendor || vendor.status !== 'approved' || product.vendor_id !== vendor.id) {
        return res.status(403).json({
          success: false,
          message: 'আপনার এই পণ্যটি সম্পাদনা করার অনুমতি নেই অথবা আপনার স্টোরটি অনুমোদিত নয়।'
        });
      }
    }

    const {
      title,
      category_id,
      description,
      price,
      discount_price,
      stock,
      sku,
      images,
      is_flash_sale,
      flash_discount_percent
    } = req.body;

    const imagesJson = images ? JSON.stringify(images) : product.images;
    const finalDiscountPrice = (discount_price !== undefined)
      ? (discount_price === null || discount_price === '' || Number(discount_price) <= 0 ? null : Number(discount_price))
      : product.discount_price;

    await run(`
      UPDATE products SET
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
      WHERE id = ?
    `, [
      title,
      category_id,
      description,
      price !== undefined ? Number(price) : null,
      finalDiscountPrice,
      stock !== undefined ? Number(stock) : null,
      sku,
      imagesJson,
      is_flash_sale !== undefined ? (is_flash_sale ? 1 : 0) : null,
      flash_discount_percent !== undefined ? Number(flash_discount_percent) : null,
      id
    ]);

    const updated = await get('SELECT * FROM products WHERE id = ?', [id]);
    res.json({
      success: true,
      message: 'Product updated successfully!',
      product: { ...updated, images: JSON.parse(updated.images) }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update product.' });
  }
};

// Delete product
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await get('SELECT * FROM products WHERE id = ?', [id]);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    if (req.user.role !== 'admin') {
      if (!req.user.vendor || req.user.vendor.status !== 'approved' || product.vendor_id !== req.user.vendor.id) {
        return res.status(403).json({ success: false, message: 'আপনার এই পণ্যটি মুছে ফেলার অনুমতি নেই।' });
      }
    }

    await run('DELETE FROM products WHERE id = ?', [id]);
    res.json({ success: true, message: 'Product deleted successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete product.' });
  }
};

// Admin approves or rejects product
const approveProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // 'approved' or 'rejected'

    if (!['approved', 'rejected', 'pending'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status. Choose approved or rejected.' });
    }

    await run('UPDATE products SET status = ? WHERE id = ?', [status, id]);
    res.json({ success: true, message: `Product status updated to ${status}.` });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update product approval status.' });
  }
};

// Vendor list of their own products
const getVendorProducts = async (req, res) => {
  try {
    const vendor = req.user.vendor;
    if (!vendor) return res.status(403).json({ success: false, message: 'Vendor store required.' });

    const products = await query(`
      SELECT p.*, c.name AS category_name
      FROM products p
      JOIN categories c ON p.category_id = c.id
      WHERE p.vendor_id = ?
      ORDER BY p.created_at DESC
    `, [vendor.id]);

    res.json({
      success: true,
      products: products.map(p => ({ ...p, images: p.images ? JSON.parse(p.images) : [] }))
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch vendor products.' });
  }
};

// Admin list of all products (with status filter)
const getAdminProducts = async (req, res) => {
  try {
    const { status } = req.query;
    let sql = `
      SELECT p.*, c.name AS category_name, v.store_name, v.id as vendor_id
      FROM products p
      JOIN categories c ON p.category_id = c.id
      JOIN vendors v ON p.vendor_id = v.id
    `;
    let params = [];

    if (status) {
      sql += " WHERE p.status = ?";
      params.push(status);
    }
    sql += " ORDER BY p.created_at DESC";

    const products = await query(sql, params);
    res.json({
      success: true,
      products: products.map(p => ({ ...p, images: p.images ? JSON.parse(p.images) : [] }))
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to retrieve products for admin.' });
  }
};

// Customer submits a review for a product
const createReview = async (req, res) => {
  try {
    const { id } = req.params;
    const { rating, comment, user_name } = req.body;
    const user = req.user;

    if (!comment || !comment.trim()) {
      return res.status(400).json({ success: false, message: 'Rating and comment are required.' });
    }

    let parsedRating = parseInt(rating, 10);
    if (isNaN(parsedRating) || parsedRating < 1 || parsedRating > 5) {
      parsedRating = 5;
    }

    const product = await get('SELECT * FROM products WHERE id = ?', [id]);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    const reviewId = uuidv4();
    const reviewerName = user?.name || user_name || 'Verified Customer';

    await run(`
      INSERT INTO reviews (id, product_id, user_id, user_name, rating, comment)
      VALUES (?, ?, ?, ?, ?, ?)
    `, [
      reviewId,
      id,
      user?.id || null,
      reviewerName,
      parsedRating,
      comment.trim()
    ]);

    // Recalculate average rating & review count
    const stats = await get(`
      SELECT COUNT(*) as review_count, AVG(rating) as avg_rating 
      FROM reviews WHERE product_id = ?
    `, [id]);

    const newRating = stats?.avg_rating ? Number(Number(stats.avg_rating).toFixed(1)) : 5.0;
    const newCount = stats?.review_count || 1;

    await run('UPDATE products SET rating = ?, review_count = ? WHERE id = ?', [newRating, newCount, id]);

    res.status(201).json({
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
    });
  } catch (error) {
    console.error('createReview error:', error);
    res.status(500).json({ success: false, message: 'Failed to submit review.', error: error.message });
  }
};

module.exports = {
  getProducts,
  getFlashDeals,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
  approveProduct,
  getVendorProducts,
  getAdminProducts,
  createReview
};
