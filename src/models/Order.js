const orderSchema = new mongoose.Schema({
  items: [],
  status: {
    type: String,
    enum: ["PENDING", "CONFIRMED", "CANCELLED"]
  }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);