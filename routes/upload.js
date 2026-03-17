const router = require("express").Router();
const multer = require("multer");
const cloudinary = require("../utils/cloudinary");

const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("image"), async (req, res) => {
  const result = await cloudinary.uploader.upload(req.file.path);

  res.json({
    imageUrl: result.secure_url,
  });
});

module.exports = router;
