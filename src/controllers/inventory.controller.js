const Inventory = require("../models/Inventory");

exports.addInventory = async (req, res) => {
  const data = await Inventory.create(req.body);
  res.json(data);
};

exports.getAvailability = async (req, res) => {

  const { sku } = req.params;

  const data = await Inventory.aggregate([
    { $match: { variantSku: sku } },
    {
      $project: {
        warehouseId: 1,
        availableStock: {
          $subtract: ["$totalStock", "$reservedStock"]
        }
      }
    }
  ]);

  res.json(data);
};