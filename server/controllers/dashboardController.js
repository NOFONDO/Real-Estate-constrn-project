const asyncHandler = require('express-async-handler');
const Property = require('../models/Property');
const Project = require('../models/Project');
const Testimonial = require('../models/Testimonial');
const Enquiry = require('../models/Enquiry');

// @desc  Aggregate stats for the admin dashboard home
// @route GET /api/dashboard/stats
// @access Private/Admin
const getStats = asyncHandler(async (req, res) => {
  const [propertyCount, projectCount, enquiryCount, testimonialCount, recentEnquiries, recentProperties] =
    await Promise.all([
      Property.countDocuments(),
      Project.countDocuments(),
      Enquiry.countDocuments(),
      Testimonial.countDocuments(),
      Enquiry.find().sort('-createdAt').limit(5),
      Property.find().sort('-createdAt').limit(5).select('title price status mainImage createdAt slug'),
    ]);

  const newEnquiries = await Enquiry.countDocuments({ status: 'New' });

  res.json({
    success: true,
    data: {
      counts: {
        properties: propertyCount,
        projects: projectCount,
        enquiries: enquiryCount,
        testimonials: testimonialCount,
        newEnquiries,
      },
      recentEnquiries,
      recentProperties,
    },
  });
});

module.exports = { getStats };
