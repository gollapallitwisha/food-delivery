const express = require('express');
const {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
  getCartSummary
} = require('../controllers/cartController');
const { protect } = require('../middleware/auth');
const {
  validateCartItem,
  validateObjectId
} = require('../middleware/validation');

const router = express.Router();

// All cart routes are protected
router.use(protect);

router.get('/', getCart);
router.get('/summary', getCartSummary);
router.post('/items', validateCartItem, addToCart);
router.put('/items/:productId', validateObjectId('productId'), updateCartItem);
router.delete('/items/:productId', validateObjectId('productId'), removeFromCart);
router.delete('/', clearCart);

module.exports = router;


