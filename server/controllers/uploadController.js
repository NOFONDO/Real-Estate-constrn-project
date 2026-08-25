const asyncHandler = require('express-async-handler');
const { cloudinary } = require('../config/cloudinary');

// @desc  Upload one or more images (multipart/form-data, field name "images")
// @route POST /api/uploads
// @access Private/Admin
const uploadImages = asyncHandler(async (req, res) => {
  if (!req.files || req.files.length === 0) {
    res.status(400);
    throw new Error('No files uploaded');
  }

  const images = req.files.map((file) => ({
    url: file.path,
    publicId: file.filename,
  }));

  res.status(201).json({ success: true, data: images });
});

// @desc  Delete an uploaded image by its Cloudinary public ID
// @route DELETE /api/uploads/:publicId
// @access Private/Admin
const deleteImage = asyncHandler(async (req, res) => {
  const { publicId } = req.params;
  await cloudinary.uploader.destroy(decodeURIComponent(publicId));
  res.json({ success: true, message: 'Image deleted successfully' });
});

module.exports = { uploadImages, deleteImage };
