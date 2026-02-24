const mongoose = require("mongoose");
const Reservation = require("../models/Reservation");
const inventoryService = require("../services/inventory.service");

exports.createOrder = async (req, res, next) => {

  const session = await mongoose.startSession();
  session.startTransaction();

  try {

    const { items } = req.body;

    await inventoryService.reserveStock(session, items);

    const reservation = await Reservation.create([{
      items,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000)
    }], { session });

    await session.commitTransaction();

    res.json({
      message: "Inventory Reserved",
      reservation
    });

  } catch (err) {

    await session.abortTransaction();
    next(err);

  } finally {
    session.endSession();
  }
};