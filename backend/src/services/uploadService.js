const fs = require("fs");
const path = require("path");
const { cloudinary, isCloudinaryConfigured } = require("../config/cloudinary");

function getUploadsBaseDir() {
  return process.env.VERCEL
    ? "/tmp/anrika-uploads"
    : path.resolve(process.cwd(), "uploads");
}

function uploadBufferToCloudinary(buffer, options = {}) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(options, (error, result) => {
      if (error) return reject(error);
      resolve(result);
    });
    stream.end(buffer);
  });
}

async function uploadMediaAsset(file, folder = "anrika/media", isPrivateDocument = false) {
  if (!file || !file.buffer) {
    return null;
  }

  if (isCloudinaryConfigured()) {
    try {
      const uploadOpts = {
        folder,
        resource_type: isPrivateDocument ? "raw" : "image",
        type: isPrivateDocument ? "authenticated" : "upload",
        use_filename: true,
        unique_filename: true,
      };

      const result = await uploadBufferToCloudinary(file.buffer, uploadOpts);
      return {
        url: result.secure_url,
        publicId: result.public_id,
        originalName: file.originalname,
        storage: "cloudinary",
      };
    } catch (err) {
      console.warn("[UploadService] Cloudinary upload unavailable, falling back to local storage:", err.message);
    }
  }

  // Fallback outside source folders (or `/tmp` on Vercel serverless when Cloudinary is unavailable)
  const uploadsRoot = path.join(getUploadsBaseDir(), folder.replace(/^anrika\//, ""));
  if (!fs.existsSync(uploadsRoot)) {
    fs.mkdirSync(uploadsRoot, { recursive: true });
  }
  const safeName = `${Date.now()}-${path.basename(file.originalname || "file").replace(/[^a-zA-Z0-9._-]/g, "_")}`;
  const fullPath = path.join(uploadsRoot, safeName);
  fs.writeFileSync(fullPath, file.buffer);

  return {
    url: `/uploads/${folder.replace(/^anrika\//, "")}/${safeName}`,
    publicId: "",
    originalName: file.originalname,
    storage: "local-dev",
  };
}

module.exports = {
  uploadMediaAsset,
  getUploadsBaseDir,
};
