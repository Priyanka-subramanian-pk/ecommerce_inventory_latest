const mongoose = require("mongoose");

const variantSchema = new mongoose.Schema({
  sku: { type: String, required: true, unique: true },
  size: String,
  color: String,
  price: Number
});

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  description: String,
  variants: [variantSchema]
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);