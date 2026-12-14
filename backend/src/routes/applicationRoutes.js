const express = require("express");
const rateLimit = require("express-rate-limit");
const controller = require("../controllers/applicationController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const { uploadResume } = require("../middleware/uploadMiddleware");
const { validate } = require("../middleware/validationMiddleware");
const { applicationUpdateSchema } = require("../validators/schemas");

const router = express.Router();

const applyLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: "Too many submissions. Please wait a few minutes." },
});

router.post("/", applyLimiter, uploadResume.single("resume"), controller.submitApplication);
router.get("/", protect, authorizeRoles("super_admin", "admin"), controller.getApplications);
router.get("/:id", protect, authorizeRoles("super_admin", "admin"), controller.getApplicationById);
router.get("/:id/resume", protect, authorizeRoles("super_admin", "admin"), controller.downloadResume);
router.put("/:id", protect, authorizeRoles("super_admin", "admin"), validate(applicationUpdateSchema), controller.updateApplication);
router.patch("/:id", protect, authorizeRoles("super_admin", "admin"), validate(applicationUpdateSchema), controller.updateApplication);
router.post("/:id/retry-sync", protect, authorizeRoles("super_admin", "admin"), controller.retrySheetSync);
router.delete("/:id", protect, authorizeRoles("super_admin", "admin"), controller.deleteApplication);

module.exports = router;
