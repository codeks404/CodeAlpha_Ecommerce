const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true, trim: true },
    image: { type: String, default: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600&h=600&fit=crop" },
    stock: { type: Number, required: true, default: 10, min: 0 },
  },
  { timestamps: true }
);

// Indexes for faster queries
productSchema.index({ category: 1 });
productSchema.index({ name: "text", description: "text" });
productSchema.index({ price: 1 });

module.exports = mongoose.model("Product", productSchema);