require('dotenv').config();
const connectDB = require('./config/db');
const Product = require('./models/Product');
const Student = require('./models/Student');
const CatalogProduct = require('./models/CatalogProduct');
const mongoose = require('mongoose');

async function seed() {
  try {
    await connectDB();

    await Promise.all([
      Product.deleteMany(),
      Student.deleteMany(),
      CatalogProduct.deleteMany()
    ]);

    await Product.create({
      name: 'Wireless Mouse',
      price: 29.99,
      category: 'Electronics',
      inStock: true
    });

    await Student.insertMany([
      { name: 'Riya Sharma', email: 'riya@example.com', age: 20, course: 'B.Tech CSE', section: 'A' },
      { name: 'Arjun Verma', email: 'arjun@example.com', age: 21, course: 'BCA', section: 'B' }
    ]);

    await CatalogProduct.create({
      name: 'Premium Headphones',
      category: 'Electronics',
      description: 'Noise-cancelling over-ear headphones',
      brand: 'SoundMax',
      variants: [
        { sku: 'HP-BL-001', color: 'Black', price: 199.99, stock: 15 },
        { sku: 'HP-WH-001', color: 'White', price: 209.99, stock: 8 }
      ],
      reviews: [
        {
          userId: new mongoose.Types.ObjectId(),
          rating: 5,
          comment: 'Excellent sound quality'
        }
      ]
    });

    console.log('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exit(1);
  }
}

seed();
