const mongoose = require('mongoose');
const slugify = require('slugify');

const imageSchema = new mongoose.Schema(
  { url: { type: String, required: true }, publicId: { type: String }, alt: { type: String, default: '' } },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Project title is required'], trim: true },
    slug: { type: String, unique: true, index: true },
    description: { type: String, required: [true, 'Description is required'] },
    location: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: ['Residential', 'Commercial', 'Renovation', 'Land Development', 'Other'],
    },
    status: { type: String, required: true, enum: ['Completed', 'Ongoing', 'Upcoming'], default: 'Ongoing' },
    images: [imageSchema],
    coverImage: { type: String },
    completionDate: { type: Date },
    isDemo: { type: Boolean, default: false },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

projectSchema.pre('validate', function (next) {
  if (this.title && (this.isModified('title') || !this.slug)) {
    this.slug = slugify(`${this.title}-${this.location || ''}`, { lower: true, strict: true });
  }
  next();
});

module.exports = mongoose.model('Project', projectSchema);
