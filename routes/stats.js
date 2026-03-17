const router = require("express").Router();
const Product = require("../models/Product");
const Order = require("../models/Order");

// DASHBOARD STATS
router.get("/", async (req, res) => {
  const products = await Product.countDocuments();
  const orders = await Order.countDocuments();

  const sales = await Order.aggregate([
    {
      $group: {
        _id: null,
        total: { $sum: "$totalAmount" }
      }
    }
  ]);

  res.json({
    products,
    orders,
    sales: sales[0]?.total || 0
  });
});

module.exports = router;
