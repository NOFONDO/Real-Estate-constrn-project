const express = require('express');
const multer = require('multer');
const { storage } = require('../config/cloudinary');
const { uploadImages, deleteImage } = require('../controllers/uploadController');
const { protect, authorize } = require('../middleware/auth');

const upload = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024 }, // 8MB per file
});

const router = express.Router();

router.post('/', protect, authorize('admin', 'editor'), upload.array('images', 10), uploadImages);
router.delete('/:publicId', protect, authorize('admin', 'editor'), deleteImage);

module.exports = router;
