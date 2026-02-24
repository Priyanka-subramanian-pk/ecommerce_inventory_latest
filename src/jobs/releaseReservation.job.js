const Reservation = require("../models/Reservation");
const Inventory = require("../models/Inventory");

exports.releaseExpiredReservations = async () => {

  const expired = await Reservation.find({
    status: "ACTIVE",
    expiresAt: { $lt: new Date() }
  });

  for (const reservation of expired) {

    for (const item of reservation.items) {

      await Inventory.updateOne(
        {
          variantSku: item.sku,
          warehouseId: item.warehouseId
        },
        {
          $inc: { reservedStock: -item.quantity }
        }
      );
    }

    reservation.status = "RELEASED";
    await reservation.save();
  }
};