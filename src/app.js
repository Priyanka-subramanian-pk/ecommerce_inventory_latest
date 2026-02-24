 const dns = require('dns');
 dns.setServers(['8.8.8.8', '8.8.4.4']);
require("dotenv").config();

const express = require("express");
const cron = require("node-cron");

const productRoutes = require("./routes/product.routes");
const inventoryRoutes = require("./routes/inventory.routes");
const orderRoutes = require("./routes/order.routes");

const errorMiddleware = require("./middlewares/error.middleware");
const { releaseExpiredReservations } = require("./jobs/releaseReservation.job");

const app = express();

app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/orders", orderRoutes);

app.use(errorMiddleware);

// cron job every minute
cron.schedule("* * * * *", async () => {
  await releaseExpiredReservations();
});

module.exports = app;