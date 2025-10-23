const express = require('express');
const {
  getUserProfile,
  updateUserProfile,
  getUserOrders,
  getUserStats,
  getAllUsers,
  getUser,
  updateUser,
  deleteUser,
  deactivateUser,
  activateUser
} = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');
const {
  validateUserUpdate,
  validateObjectId
} = require('../middleware/validation');

const router = express.Router();

// User profile routes
router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, validateUserUpdate, updateUserProfile);
router.get('/orders', protect, getUserOrders);
router.get('/stats', protect, getUserStats);

// Admin routes
router.get('/', protect, authorize('admin'), getAllUsers);
router.get('/:id', protect, authorize('admin'), validateObjectId('id'), getUser);
router.put('/:id', protect, authorize('admin'), validateObjectId('id'), updateUser);
router.delete('/:id', protect, authorize('admin'), validateObjectId('id'), deleteUser);
router.put('/:id/deactivate', protect, authorize('admin'), validateObjectId('id'), deactivateUser);
router.put('/:id/activate', protect, authorize('admin'), validateObjectId('id'), activateUser);

module.exports = router;


