const express = require("express");
const app = express();

app.use(express.json());

// Routes
const productRoutes = require("./routes/productRoutes");
const navigationRoutes = require("./routes/navigationRoutes");

// Register Routes
app.use(productRoutes);
app.use(navigationRoutes);

module.exports = app;