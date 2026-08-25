const asyncHandler = require('express-async-handler');
const crypto = require('crypto');
const Enquiry = require('../models/Enquiry');
const sendEmail = require('../utils/sendEmail');

// @desc  Submit a public contact/enquiry form
// @route POST /api/enquiries
// @access Public
const createEnquiry = asyncHandler(async (req, res) => {
  const { name, email, phone, subject, service, propertyId, message } = req.body;

  if (!name || !email || !message) {
    res.status(400);
    throw new Error('Name, email and message are required');
  }

  // Basic duplicate-submission guard: same email + message hash within the last 2 minutes
  const ipHash = crypto
    .createHash('sha256')
    .update(`${req.ip}-${email}-${message}`)
    .digest('hex');

  const recentDuplicate = await Enquiry.findOne({
    ipHash,
    createdAt: { $gte: new Date(Date.now() - 2 * 60 * 1000) },
  });

  if (recentDuplicate) {
    res.status(429);
    throw new Error('This enquiry was already submitted. Our team will be in touch soon.');
  }

  const enquiry = await Enquiry.create({
    name,
    email,
    phone,
    subject,
    service,
    propertyId: propertyId || null,
    message,
    ipHash,
  });

  // Best-effort email notification - never blocks the response if mail isn't configured
  sendEmail({
    subject: `New website enquiry: ${subject || service || 'General'}`,
    text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || '-'}\nService: ${service || '-'}\n\nMessage:\n${message}`,
  }).catch((err) => console.error('[sendEmail] failed:', err.message));

  res.status(201).json({
    success: true,
    message: 'Your enquiry has been submitted successfully. We will get back to you shortly.',
    data: { id: enquiry._id },
  });
});

// @desc  Get all enquiries
// @route GET /api/enquiries
// @access Private/Admin
const getEnquiries = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.search) {
    const regex = new RegExp(req.query.search, 'i');
    filter.$or = [{ name: regex }, { email: regex }, { message: regex }];
  }
  const enquiries = await Enquiry.find(filter).sort('-createdAt').populate('propertyId', 'title slug');
  res.json({ success: true, count: enquiries.length, data: enquiries });
});

// @desc  Update enquiry status
// @route PATCH /api/enquiries/:id
// @access Private/Admin
const updateEnquiryStatus = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findById(req.params.id);
  if (!enquiry) {
    res.status(404);
    throw new Error('Enquiry not found');
  }
  enquiry.status = req.body.status || enquiry.status;
  await enquiry.save();
  res.json({ success: true, data: enquiry });
});

// @desc  Delete/archive enquiry
// @route DELETE /api/enquiries/:id
// @access Private/Admin
const deleteEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findById(req.params.id);
  if (!enquiry) {
    res.status(404);
    throw new Error('Enquiry not found');
  }
  await enquiry.deleteOne();
  res.json({ success: true, message: 'Enquiry deleted successfully' });
});

module.exports = { createEnquiry, getEnquiries, updateEnquiryStatus, deleteEnquiry };
