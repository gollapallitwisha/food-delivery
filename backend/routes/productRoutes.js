const express = require('express');
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductsByCategory,
  getFeaturedProducts,
  getPopularProducts,
  searchProducts,
  updateProductRating,
  getCategories
} = require('../controllers/productController');
const { protect, authorize } = require('../middleware/auth');
const {
  validateProduct,
  validateObjectId,
  validatePagination,
  validateProductFilters
} = require('../middleware/validation');

const router = express.Router();

// Public routes
router.get('/', validatePagination, validateProductFilters, getProducts);
router.get('/categories', getCategories);
router.get('/featured', getFeaturedProducts);
router.get('/popular', getPopularProducts);
router.get('/search', searchProducts);
router.get('/category/:category', getProductsByCategory);
router.get('/:id', validateObjectId('id'), getProduct);

// Protected routes
router.put('/:id/rating', protect, validateObjectId('id'), updateProductRating);

// Admin routes
router.post('/', protect, authorize('admin'), validateProduct, createProduct);
router.put('/:id', protect, authorize('admin'), validateObjectId('id'), validateProduct, updateProduct);
router.delete('/:id', protect, authorize('admin'), validateObjectId('id'), deleteProduct);

module.exports = router;


