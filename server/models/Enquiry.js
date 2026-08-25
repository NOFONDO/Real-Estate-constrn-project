const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    email: { type: String, required: [true, 'Email is required'], trim: true, lowercase: true },
    phone: { type: String, trim: true },
    subject: { type: String, trim: true },
    service: {
      type: String,
      enum: [
        'Construction', 'Real Estate', 'Property Purchase', 'Land',
        'Renovation', 'Property Management', 'Consultation', 'Other',
      ],
      default: 'Other',
    },
    propertyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', default: null },
    message: { type: String, required: [true, 'Message is required'] },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'In Progress', 'Completed', 'Archived'],
      default: 'New',
    },
    ipHash: { type: String, select: false }, // for basic duplicate/spam detection
  },
  { timestamps: true }
);

module.exports = mongoose.model('Enquiry', enquirySchema);
