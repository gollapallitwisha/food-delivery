const express = require('express');
const {
  createOrder,
  getMyOrders,
  getAllOrders,
  getOrder,
  updateOrderStatus,
  assignDeliveryPerson,
  rateOrder,
  cancelOrder,
  getOrderStats
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');
const {
  validateOrder,
  validateObjectId
} = require('../middleware/validation');

const router = express.Router();

// Protected routes
router.post('/', protect, validateOrder, createOrder);
router.get('/my-orders', protect, getMyOrders);
router.get('/stats', protect, authorize('admin'), getOrderStats);
router.get('/:id', protect, validateObjectId('id'), getOrder);
router.put('/:id/rate', protect, validateObjectId('id'), rateOrder);
router.put('/:id/cancel', protect, validateObjectId('id'), cancelOrder);

// Admin routes
router.get('/admin/all', protect, authorize('admin'), getAllOrders);
router.put('/:id/status', protect, authorize('admin', 'delivery'), validateObjectId('id'), updateOrderStatus);
router.put('/:id/assign', protect, authorize('admin'), validateObjectId('id'), assignDeliveryPerson);

module.exports = router;


