const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Product",
  new mongoose.Schema(
    {
      name: String,
      price: Number,
      imageUrl: String,
      description: String,
      stock: Number,
    },
    { timestamps: true }
  )
);
