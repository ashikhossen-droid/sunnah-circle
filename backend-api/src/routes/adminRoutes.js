const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/adminController');
const { updateOrderStatus } = require('../controllers/orderController');
const { authenticate, authorize } = require('../middleware/auth');

router.use(authenticate, authorize(['admin']));

router.get('/dashboard', getAdminDashboard);
router.get('/vendors', getVendors);
router.put('/vendors/:id/status', updateVendorStatus);
router.get('/payouts', getPayoutRequests);
router.put('/payouts/:id/status', updatePayoutStatus);
router.put('/orders/:id/status', updateOrderStatus);
router.get('/settings', getPlatformSettings);
router.put('/settings', updatePlatformSettings);
router.get('/customers', getCustomers);
router.put('/customers/:id/status', updateCustomerStatus);
router.get('/audit-logs', getAuditLogs);
router.put('/products/bulk-approve', bulkApproveProducts);

module.exports = router;
