const mongoose = require('mongoose');
const slugify = require('slugify');

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Service title is required'], trim: true },
    slug: { type: String, unique: true },
    description: { type: String, required: [true, 'Short description is required'] },
    details: { type: String },
    image: { type: String },
    icon: { type: String, default: 'Hammer' }, // lucide-react icon name
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

serviceSchema.pre('validate', function (next) {
  if (this.title && (this.isModified('title') || !this.slug)) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

module.exports = mongoose.model('Service', serviceSchema);
