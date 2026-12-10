const express = require('express');
const router = express.Router();
const {
  createOrder,
  getMyOrders,
  getOrderDetails,
  getVendorOrders,
  updateVendorItemStatus,
  getAllOrders,
  updateOrderStatus
} = require('../controllers/orderController');
const { authenticate, authorize, optionalAuth } = require('../middleware/auth');
const { orderRateLimiter } = require('../middleware/security');

// Public or logged-in customer order creation (Protected with Rate Limiting)
router.post('/checkout', orderRateLimiter, optionalAuth, createOrder);
router.post('/', orderRateLimiter, optionalAuth, createOrder);

// Tracking / order details by number (public or customer)
router.get('/track/:identifier', optionalAuth, getOrderDetails);

// Customer my-orders
router.get('/my-orders', authenticate, authorize(['customer', 'vendor', 'admin']), getMyOrders);

// Vendor orders
router.get('/vendor/my-orders', authenticate, authorize(['vendor']), getVendorOrders);
router.put('/vendor/items/:itemId/status', authenticate, authorize(['vendor']), updateVendorItemStatus);

// Admin orders
router.get('/admin/all', authenticate, authorize(['admin']), getAllOrders);
router.put('/admin/:id/status', authenticate, authorize(['admin']), updateOrderStatus);

module.exports = router;
