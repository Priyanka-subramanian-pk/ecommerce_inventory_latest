const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema({
  items: [
    {
      sku: String,
      warehouseId: mongoose.Types.ObjectId,
      quantity: Number
    }
  ],
  status: {
    type: String,
    enum: ["ACTIVE", "RELEASED", "CONFIRMED"],
    default: "ACTIVE"
  },
  expiresAt: Date
}, { timestamps: true });

reservationSchema.index({ expiresAt: 1 });

module.exports = mongoose.model("Reservation", reservationSchema);