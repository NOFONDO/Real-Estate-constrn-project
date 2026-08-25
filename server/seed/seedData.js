/**
 * Seed script - populates the database with demo content so the site
 * works immediately after installation. All demo content is clearly
 * flagged (isDemo / isSample) so it is never mistaken for real SCHALOM data.
 *
 * Usage:
 *   npm run seed          -> import demo data + create admin user
 *   npm run seed:destroy  -> wipe all collections
 */
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');

const User = require('../models/User');
const Property = require('../models/Property');
const Project = require('../models/Project');
const Service = require('../models/Service');
const Testimonial = require('../models/Testimonial');

const services = [
  { title: 'Construction', description: 'Residential and commercial construction solutions built to last.', icon: 'HardHat', order: 1 },
  { title: 'Custom Home Construction', description: 'Homes built around your requirements, land and architectural plans.', icon: 'Home', order: 2 },
  { title: 'Property Development', description: 'End-to-end development of residential and commercial properties.', icon: 'Building2', order: 3 },
  { title: 'Real Estate', description: 'Property buying, selling and investment assistance.', icon: 'KeyRound', order: 4 },
  { title: 'Land & Property', description: 'Verified land and property opportunities.', icon: 'MapPin', order: 5 },
  { title: 'Renovation & Remodeling', description: 'Modernizing and improving existing buildings.', icon: 'Hammer', order: 6 },
  { title: 'Project Management', description: 'Professional coordination and monitoring of construction projects.', icon: 'ClipboardList', order: 7 },
  { title: 'Property Management', description: 'Ongoing maintenance and management of your property.', icon: 'ShieldCheck', order: 8 },
];

const properties = [
  {
    title: 'Modern 4-Bedroom Family Residence',
    description: 'A demo listing showing how a spacious family home appears on the SCHALOM platform. Replace with real property details.',
    propertyType: 'House', transactionType: 'Sale', price: 85000000,
    location: { address: 'Demo Street', city: 'Douala', region: 'Littoral' },
    bedrooms: 4, bathrooms: 3, size: 320, landSize: 500,
    features: ['Fitted kitchen', 'Boys quarters', 'Secure compound', 'Parking for 3 cars'],
    images: [{ url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600', alt: 'Modern family residence exterior' }],
    mainImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600',
    status: 'Available', featured: true,
  },
  {
    title: 'Contemporary 3-Bedroom Apartment',
    description: 'Demo listing for a city-centre apartment. Replace with real property details.',
    propertyType: 'Apartment', transactionType: 'Rent', price: 350000,
    location: { address: 'Demo Avenue', city: 'Yaoundé', region: 'Centre' },
    bedrooms: 3, bathrooms: 2, size: 140,
    features: ['Elevator access', '24/7 security', 'Balcony'],
    images: [{ url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1600', alt: 'Contemporary apartment building' }],
    mainImage: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1600',
    status: 'Available', featured: true,
  },
  {
    title: 'Commercial Plot Ready for Development',
    description: 'Demo land listing along a commercial corridor. Replace with real property details.',
    propertyType: 'Land', transactionType: 'Sale', price: 45000000,
    location: { address: 'Demo Road', city: 'Douala', region: 'Littoral' },
    landSize: 1200,
    features: ['Title deed available', 'Road access', 'Flat terrain'],
    images: [{ url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600', alt: 'Open commercial land plot' }],
    mainImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600',
    status: 'Available', featured: true,
  },
  {
    title: 'Executive Office Space',
    description: 'Demo commercial listing for a business-district office. Replace with real property details.',
    propertyType: 'Office', transactionType: 'Rent', price: 900000,
    location: { address: 'Demo Business District', city: 'Douala', region: 'Littoral' },
    size: 220,
    features: ['Open floor plan', 'Backup power', 'Meeting rooms'],
    images: [{ url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600', alt: 'Modern office interior' }],
    mainImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600',
    status: 'Available', featured: false,
  },
];

const projects = [
  {
    title: 'Sample Residential Development',
    description: 'Demo construction project shown to illustrate the Projects page. Replace with a verified SCHALOM project.',
    location: 'Douala, Littoral', category: 'Residential', status: 'Completed',
    images: [{ url: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600', alt: 'Residential development' }],
    coverImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600',
    isDemo: true, featured: true,
  },
  {
    title: 'Sample Commercial Complex',
    description: 'Demo commercial construction project. Replace with a verified SCHALOM project.',
    location: 'Yaoundé, Centre', category: 'Commercial', status: 'Ongoing',
    images: [{ url: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1600', alt: 'Commercial building under construction' }],
    coverImage: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1600',
    isDemo: true, featured: true,
  },
  {
    title: 'Sample Renovation Project',
    description: 'Demo renovation project shown for layout purposes. Replace with a verified SCHALOM project.',
    location: 'Douala, Littoral', category: 'Renovation', status: 'Upcoming',
    images: [{ url: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?q=80&w=1600', alt: 'Building renovation site' }],
    coverImage: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?q=80&w=1600',
    isDemo: true, featured: false,
  },
];

const testimonials = [
  { clientName: 'Sample Client A', message: 'Sample testimonial — replace with actual client feedback.', service: 'Construction', rating: 5, isSample: true, approved: true },
  { clientName: 'Sample Client B', message: 'Sample testimonial — replace with actual client feedback.', service: 'Real Estate', rating: 5, isSample: true, approved: true },
  { clientName: 'Sample Client C', message: 'Sample testimonial — replace with actual client feedback.', service: 'Renovation & Remodeling', rating: 4, isSample: true, approved: true },
];

const importData = async () => {
  await connectDB();
  try {
    await Promise.all([
      Property.deleteMany(),
      Project.deleteMany(),
      Service.deleteMany(),
      Testimonial.deleteMany(),
    ]);

    await Service.insertMany(services);
    await Property.insertMany(properties);
    await Project.insertMany(projects);
    await Testimonial.insertMany(testimonials);

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@schalom.com';
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      await User.create({
        name: process.env.ADMIN_NAME || 'SCHALOM Admin',
        email: adminEmail,
        password: process.env.ADMIN_PASSWORD || 'ChangeMe123!',
        role: 'admin',
      });
      console.log(`Admin user created: ${adminEmail}`);
    } else {
      console.log('Admin user already exists - skipping creation.');
    }

    console.log('Demo data imported successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Seed import failed:', error);
    process.exit(1);
  }
};

const destroyData = async () => {
  await connectDB();
  try {
    await Promise.all([
      Property.deleteMany(),
      Project.deleteMany(),
      Service.deleteMany(),
      Testimonial.deleteMany(),
      User.deleteMany(),
    ]);
    console.log('All data destroyed.');
    process.exit(0);
  } catch (error) {
    console.error('Seed destroy failed:', error);
    process.exit(1);
  }
};

if (process.argv.includes('-d')) {
  destroyData();
} else {
  importData();
}
