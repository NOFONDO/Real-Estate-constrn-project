const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema(
  {
    clientName: { type: String, required: [true, 'Client name is required'], trim: true },
    message: { type: String, required: [true, 'Testimonial message is required'] },
    service: { type: String, trim: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    image: { type: String },
    isSample: { type: Boolean, default: false },
    approved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Testimonial', testimonialSchema);
