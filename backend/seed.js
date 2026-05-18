import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';
import User from './models/User.js';
import Product from './models/Product.js';
import dotenv from 'dotenv';

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});

    // Create users
    const users = await User.create([
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123',
        role: 'admin',
        phone: '1234567890',
        address: {
          street: '123 Main St',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'USA',
        },
      },
      {
        name: 'John Doe',
        email: 'user@example.com',
        password: 'user123',
        role: 'user',
        phone: '9876543210',
        address: {
          street: '456 Oak Ave',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90001',
          country: 'USA',
        },
      },
    ]);

    console.log('✅ Users created:', users.length);

    // Create products
    const products = await Product.create([
      {
        name: 'Wireless Headphones',
        description: 'Premium noise-cancelling wireless headphones with 30-hour battery life',
        price: 149.99,
        originalPrice: 199.99,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
        rating: 4.5,
        reviews: 128,
        stock: 50,
        seller: 'E-Commerce Store',
      },
      {
        name: 'Smart Watch',
        description: 'Advanced fitness tracking smartwatch with heart rate monitor',
        price: 199.99,
        originalPrice: 299.99,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
        rating: 4,
        reviews: 95,
        stock: 30,
        seller: 'E-Commerce Store',
      },
      {
        name: 'Cotton T-Shirt',
        description: 'Comfortable 100% organic cotton t-shirt',
        price: 29.99,
        category: 'Clothing',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
        rating: 4,
        reviews: 200,
        stock: 100,
        seller: 'E-Commerce Store',
      },
      {
        name: 'Yoga Mat',
        description: 'Non-slip yoga mat with carrying strap',
        price: 39.99,
        originalPrice: 49.99,
        category: 'Sports',
        image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400',
        rating: 5,
        reviews: 150,
        stock: 75,
        seller: 'E-Commerce Store',
      },
      {
        name: 'Coffee Maker',
        description: 'Programmable coffee maker with thermal carafe',
        price: 79.99,
        originalPrice: 99.99,
        category: 'Home',
        image: 'https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=400',
        rating: 4.5,
        reviews: 180,
        stock: 45,
        seller: 'E-Commerce Store',
      },
      {
        name: 'Running Shoes',
        description: 'Professional running shoes with gel cushioning',
        price: 89.99,
        originalPrice: 129.99,
        category: 'Sports',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
        rating: 4,
        reviews: 220,
        stock: 60,
        seller: 'E-Commerce Store',
      },
      {
        name: 'Skincare Serum',
        description: 'Vitamin C serum for brightening skin',
        price: 34.99,
        originalPrice: 49.99,
        category: 'Beauty',
        image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400',
        rating: 4.5,
        reviews: 110,
        stock: 80,
        seller: 'E-Commerce Store',
      },
      {
        name: 'Python Programming Book',
        description: 'Learn Python programming from beginner to advanced',
        price: 44.99,
        originalPrice: 59.99,
        category: 'Books',
        image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=400',
        rating: 5,
        reviews: 95,
        stock: 120,
        seller: 'E-Commerce Store',
      },
      {
        name: 'Wireless Mouse',
        description: 'Ergonomic wireless mouse with precision tracking',
        price: 24.99,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1586253408a1-b4eba9b48b4c?w=400',
        rating: 4,
        reviews: 145,
        stock: 150,
        seller: 'E-Commerce Store',
      },
      {
        name: 'USB-C Cable',
        description: 'Durable 6ft USB-C charging and data cable',
        price: 12.99,
        originalPrice: 19.99,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1609034227505-5876f6aa4e90?w=400',
        rating: 4,
        reviews: 300,
        stock: 200,
        seller: 'E-Commerce Store',
      },
      {
        name: 'Desk Lamp',
        description: 'LED desk lamp with adjustable brightness',
        price: 54.99,
        originalPrice: 74.99,
        category: 'Home',
        image: 'https://images.unsplash.com/photo-1565636192335-14c46fa1120b?w=400',
        rating: 4.5,
        reviews: 85,
        stock: 40,
        seller: 'E-Commerce Store',
      },
      {
        name: 'Bluetooth Speaker',
        description: 'Portable waterproof Bluetooth speaker with 12-hour battery',
        price: 69.99,
        originalPrice: 99.99,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
        rating: 4.5,
        reviews: 175,
        stock: 55,
        seller: 'E-Commerce Store',
      },
    ]);

    console.log('✅ Products created:', products.length);
    console.log('✅ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
