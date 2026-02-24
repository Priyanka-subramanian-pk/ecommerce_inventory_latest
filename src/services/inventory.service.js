const Inventory = require("../models/Inventory");

exports.reserveStock = async (session, items) => {

  for (const item of items) {

    const result = await Inventory.findOneAndUpdate(
      {
        variantSku: item.sku,
        warehouseId: item.warehouseId,
        $expr: {
          $gte: [
            "$totalStock",
            { $add: ["$reservedStock", item.quantity] }
          ]
        }
      },
      {
        $inc: { reservedStock: item.quantity }
      },
      {
        session,
        new: true
      }
    );

    if (!result) {
      throw new Error("Insufficient stock");
    }
  }
};