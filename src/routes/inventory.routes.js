const router = require("express").Router();
const controller = require("../controllers/inventory.controller");

router.post("/", controller.addInventory);
router.get("/:sku", controller.getAvailability);

module.exports = router;