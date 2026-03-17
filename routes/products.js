const router = require("express").Router();
const Product = require("../models/Product");


// =================================================
// GET PRODUCTS (SEARCH + PAGINATION + NORMAL)
// =================================================
router.get("/", async (req, res) => {
  try {
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 10);
    const search = req.query.search || "";

    const query = {
      name: { $regex: search, $options: "i" },
    };

    const total = await Product.countDocuments(query);

    const products = await Product.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      data: products,
      total,
      page,
      pages: Math.ceil(total / limit),
    });

  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});


// =================================================
// ADD PRODUCT
// =================================================
router.post("/", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.json(product);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});


// =================================================
// UPDATE PRODUCT
// =================================================
router.put("/:id", async (req, res) => {
  try {
    await Product.findByIdAndUpdate(req.params.id, req.body);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});


// =================================================
// DELETE PRODUCT
// =================================================
router.delete("/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});


// =================================================
module.exports = router;
