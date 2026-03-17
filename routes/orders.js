const router = require("express").Router();
const Order = require("../models/Order");

// GET all
router.get("/", async (req, res) => {
  const data = await Order.find().sort({ createdAt: -1 });
  res.json(data);
});

// CREATE
router.post("/", async (req, res) => {
  const order = await Order.create(req.body);
  res.json(order);
});

// UPDATE STATUS
router.put("/:id", async (req, res) => {
  await Order.findByIdAndUpdate(req.params.id, {
    status: req.body.status,
  });
  res.json({ success: true });
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Order.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;
