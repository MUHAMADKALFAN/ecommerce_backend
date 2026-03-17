const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Order",
  new mongoose.Schema(
    {
      customerName: String,
      mobile: String,
      address: String,
      status: { type: String, default: "pending" },
      totalAmount: Number,
    },
    { timestamps: true }
  )
);
