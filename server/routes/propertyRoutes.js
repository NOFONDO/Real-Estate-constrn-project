const express = require('express');
const {
  getProperties, getFeaturedProperties, getPropertyBySlug,
  createProperty, updateProperty, deleteProperty, togglePublish,
} = require('../controllers/propertyController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', getProperties);
router.get('/featured', getFeaturedProperties);
router.get('/:slug', getPropertyBySlug);

router.post('/', protect, authorize('admin', 'editor'), createProperty);
router.put('/:id', protect, authorize('admin', 'editor'), updateProperty);
router.delete('/:id', protect, authorize('admin'), deleteProperty);
router.patch('/:id/publish', protect, authorize('admin', 'editor'), togglePublish);

module.exports = router;
