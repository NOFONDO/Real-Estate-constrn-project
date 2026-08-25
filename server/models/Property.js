const mongoose = require('mongoose');
const slugify = require('slugify');

const imageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String },
    alt: { type: String, default: '' },
  },
  { _id: false }
);

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Property title is required'], trim: true },
    slug: { type: String, unique: true, index: true },
    referenceNumber: { type: String, unique: true },
    description: { type: String, required: [true, 'Description is required'] },
    propertyType: {
      type: String,
      required: true,
      enum: ['House', 'Apartment', 'Villa', 'Land', 'Commercial', 'Office', 'Shop', 'Other'],
    },
    transactionType: { type: String, required: true, enum: ['Sale', 'Rent'] },
    price: { type: Number, required: [true, 'Price is required'], min: 0 },
    priceUnit: { type: String, default: 'XAF' },
    location: {
      address: { type: String, required: true },
      city: { type: String, required: true },
      region: { type: String },
      country: { type: String, default: 'Cameroon' },
    },
    bedrooms: { type: Number, default: 0, min: 0 },
    bathrooms: { type: Number, default: 0, min: 0 },
    size: { type: Number, min: 0 }, // built-up size in sqm
    landSize: { type: Number, min: 0 }, // land size in sqm
    features: [{ type: String, trim: true }],
    images: [imageSchema],
    mainImage: { type: String },
    status: { type: String, enum: ['Available', 'Reserved', 'Sold', 'Rented'], default: 'Available' },
    published: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

propertySchema.index({ title: 'text', description: 'text', 'location.city': 'text' });

propertySchema.pre('validate', async function (next) {
  if (this.title && (this.isModified('title') || !this.slug)) {
    this.slug = slugify(`${this.title}-${this.location?.city || ''}`, { lower: true, strict: true });
  }
  if (!this.referenceNumber) {
    this.referenceNumber = `SCH-P-${Date.now().toString().slice(-8)}`;
  }
  next();
});

module.exports = mongoose.model('Property', propertySchema);
