import express from "express";
import multer from "multer";

const router = express.Router();

const storage = multer.memoryStorage();

const allowedMimeTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

const fileFilter = (req, file, cb) => {
  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, JPEG, PNG, and WEBP image files are allowed."));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2 MB limit
});

// POST /api/upload
router.post("/", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "Please select an image file to upload.",
    });
  }

  const base64Image = req.file.buffer.toString("base64");
  const dataUrl = `data:${req.file.mimetype};base64,${base64Image}`;

  return res.status(201).json({
    success: true,
    message: "Image uploaded successfully.",
    imageUrl: dataUrl,
    fullUrl: dataUrl,
  });
});

export default router;
