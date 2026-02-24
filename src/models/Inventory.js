const mongoose = require("mongoose");

const inventorySchema = new mongoose.Schema({
  productId: mongoose.Types.ObjectId,
  variantSku: String,
  warehouseId: mongoose.Types.ObjectId,
  totalStock: Number,
  reservedStock: { type: Number, default: 0 }
});

inventorySchema.index({ variantSku: 1, warehouseId: 1 });

module.exports = mongoose.model("Inventory", inventorySchema);