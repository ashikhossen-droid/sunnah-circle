const express = require('express');
const router = express.Router();
const {
  getPublicVendors,
  getPublicVendorShop,
  getVendorDashboard,
  requestPayout,
  getPayouts,
  updateStoreSettings
} = require('../controllers/vendorController');
const { authenticate, authorize } = require('../middleware/auth');

// Public storefronts for vendors
router.get('/', getPublicVendors);
router.get('/public/all', getPublicVendors);
router.get('/shop/:slug', getPublicVendorShop);

// Private vendor management
router.get('/dashboard', authenticate, authorize(['vendor']), getVendorDashboard);
router.post('/payout', authenticate, authorize(['vendor']), requestPayout);
router.get('/payouts', authenticate, authorize(['vendor']), getPayouts);
router.put('/settings', authenticate, authorize(['vendor']), updateStoreSettings);

module.exports = router;
