// Run with: npm run seed
require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const sampleProducts = [
  {
    name: "Wireless Bluetooth Headphones",
    description: "Over-ear headphones with noise cancellation and 30-hour battery life.",
    price: 49.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop",
    stock: 25,
  },
  {
    name: "Smart Fitness Watch",
    description: "Tracks heart rate, steps, sleep, and notifications. Water resistant.",
    price: 89.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop",
    stock: 15,
  },
  {
    name: "Cotton Casual T-Shirt",
    description: "Soft, breathable 100% cotton t-shirt available in multiple colors.",
    price: 14.99,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop",
    stock: 50,
  },
  {
    name: "Running Shoes",
    description: "Lightweight running shoes with cushioned sole for all-day comfort.",
    price: 59.99,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop",
    stock: 30,
  },
  {
    name: "Stainless Steel Water Bottle",
    description: "Keeps drinks cold for 24 hours or hot for 12 hours. 1L capacity.",
    price: 19.99,
    category: "Home & Kitchen",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&h=600&fit=crop",
    stock: 40,
  },
  {
    name: "Non-Stick Frying Pan",
    description: "10-inch non-stick frying pan, dishwasher safe, even heat distribution.",
    price: 24.99,
    category: "Home & Kitchen",
    image: "https://images.unsplash.com/photo-1556909114-44e3e70034e2?w=600&h=600&fit=crop",
    stock: 20,
  },
  {
    name: "Yoga Mat",
    description: "Extra thick non-slip yoga mat with carrying strap.",
    price: 22.99,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&h=600&fit=crop",
    stock: 35,
  },
  {
    name: "Adjustable Dumbbell Set",
    description: "5-25kg adjustable dumbbell set for home workouts.",
    price: 129.99,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=600&h=600&fit=crop",
    stock: 10,
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for seeding...");

    await Product.deleteMany({});
    console.log("Cleared existing products");

    await Product.insertMany(sampleProducts);
    console.log(`✅ Inserted ${sampleProducts.length} sample products`);

    process.exit(0);
  } catch (err) {
    console.error("Seeding error:", err);
    process.exit(1);
  }
};

seedDB();