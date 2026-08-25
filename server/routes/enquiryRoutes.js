const express = require('express');
const {
  createEnquiry, getEnquiries, updateEnquiryStatus, deleteEnquiry,
} = require('../controllers/enquiryController');
const { protect, authorize } = require('../middleware/auth');
const { enquiryLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.post('/', enquiryLimiter, createEnquiry);
router.get('/', protect, authorize('admin', 'editor'), getEnquiries);
router.patch('/:id', protect, authorize('admin', 'editor'), updateEnquiryStatus);
router.delete('/:id', protect, authorize('admin'), deleteEnquiry);

module.exports = router;
