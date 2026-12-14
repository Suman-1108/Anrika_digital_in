const multer = require("multer");
const path = require("path");
const { AppError } = require("../utils/apiResponse");

const storage = multer.memoryStorage();

const RESUME_MIMES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);
const RESUME_EXTS = new Set([".pdf", ".doc", ".docx"]);

const IMAGE_MIMES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

const uploadResume = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname || "").toLowerCase();
    if (RESUME_EXTS.has(ext) && (RESUME_MIMES.has(file.mimetype) || file.mimetype === "application/octet-stream")) {
      return cb(null, true);
    }
    cb(new AppError("Invalid resume file format. Only PDF, DOC, and DOCX files up to 10MB are allowed.", 400));
  },
});

const uploadImage = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname || "").toLowerCase();
    if (IMAGE_EXTS.has(ext) && IMAGE_MIMES.has(file.mimetype)) {
      return cb(null, true);
    }
    cb(new AppError("Invalid image format. Only JPG, PNG, WEBP, and AVIF images up to 5MB are allowed.", 400));
  },
});

module.exports = {
  uploadResume,
  uploadImage,
};
