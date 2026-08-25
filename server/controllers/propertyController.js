const asyncHandler = require('express-async-handler');
const Property = require('../models/Property');
const ApiFeatures = require('../utils/apiFeatures');

// @desc  Get all properties (public: only published)
// @route GET /api/properties
// @access Public
const getProperties = asyncHandler(async (req, res) => {
  const baseFilter = req.admin ? {} : { published: true };
  const features = new ApiFeatures(Property.find(baseFilter), req.query)
    .search(['title', 'description', 'location.city', 'location.address'])
    .filter()
    .sort()
    .limitFields()
    .paginate();

  const [properties, total] = await Promise.all([
    features.query,
    Property.countDocuments(baseFilter),
  ]);

  res.json({
    success: true,
    count: properties.length,
    total,
    page: features.pagination.page,
    pages: Math.ceil(total / features.pagination.limit),
    data: properties,
  });
});

// @desc  Get featured properties
// @route GET /api/properties/featured
// @access Public
const getFeaturedProperties = asyncHandler(async (req, res) => {
  const properties = await Property.find({ published: true, featured: true })
    .sort('-createdAt')
    .limit(6);
  res.json({ success: true, data: properties });
});

// @desc  Get single property by slug
// @route GET /api/properties/:slug
// @access Public
const getPropertyBySlug = asyncHandler(async (req, res) => {
  const property = await Property.findOne({ slug: req.params.slug });

  if (!property || (!property.published && !req.admin)) {
    res.status(404);
    throw new Error('Property not found');
  }

  property.views += 1;
  await property.save();

  res.json({ success: true, data: property });
});

// @desc  Create property
// @route POST /api/properties
// @access Private/Admin
const createProperty = asyncHandler(async (req, res) => {
  const property = await Property.create(req.body);
  res.status(201).json({ success: true, data: property });
});

// @desc  Update property
// @route PUT /api/properties/:id
// @access Private/Admin
const updateProperty = asyncHandler(async (req, res) => {
  const property = await Property.findById(req.params.id);
  if (!property) {
    res.status(404);
    throw new Error('Property not found');
  }
  Object.assign(property, req.body);
  await property.save();
  res.json({ success: true, data: property });
});

// @desc  Delete property
// @route DELETE /api/properties/:id
// @access Private/Admin
const deleteProperty = asyncHandler(async (req, res) => {
  const property = await Property.findById(req.params.id);
  if (!property) {
    res.status(404);
    throw new Error('Property not found');
  }
  await property.deleteOne();
  res.json({ success: true, message: 'Property deleted successfully' });
});

// @desc  Toggle publish status
// @route PATCH /api/properties/:id/publish
// @access Private/Admin
const togglePublish = asyncHandler(async (req, res) => {
  const property = await Property.findById(req.params.id);
  if (!property) {
    res.status(404);
    throw new Error('Property not found');
  }
  property.published = !property.published;
  await property.save();
  res.json({ success: true, data: property });
});

module.exports = {
  getProperties,
  getFeaturedProperties,
  getPropertyBySlug,
  createProperty,
  updateProperty,
  deleteProperty,
  togglePublish,
};
