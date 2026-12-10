const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/productController');
const { authenticate, authorize, optionalAuth } = require('../middleware/auth');
const { reviewRateLimiter } = require('../middleware/security');

// Public routes
router.get('/', getProducts);
router.get('/flash-deals', getFlashDeals);
router.get('/details/:slug', getProductBySlug);
router.post('/:id/reviews', reviewRateLimiter, optionalAuth, createReview);

// Vendor product routes
router.get('/vendor/my-products', authenticate, authorize(['vendor']), getVendorProducts);
router.post('/vendor', authenticate, authorize(['vendor']), createProduct);
router.put('/vendor/:id', authenticate, authorize(['vendor', 'admin']), updateProduct);
router.delete('/vendor/:id', authenticate, authorize(['vendor', 'admin']), deleteProduct);

// Admin product moderation routes
router.get('/admin/all', authenticate, authorize(['admin']), getAdminProducts);
router.put('/admin/approve/:id', authenticate, authorize(['admin']), approveProduct);

module.exports = router;
