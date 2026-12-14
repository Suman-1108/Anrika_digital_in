const express = require("express");
const controller = require("../controllers/projectController");
const { optionalAuth, protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const { uploadImage } = require("../middleware/uploadMiddleware");

const router = express.Router();

router.get("/", optionalAuth, controller.getAll);
router.get("/:id", optionalAuth, controller.getOne);
router.post("/", protect, authorizeRoles("super_admin", "admin"), controller.createOne);
router.post("/upload", protect, authorizeRoles("super_admin", "admin"), uploadImage.single("image"), controller.uploadProjectImage);
router.put("/:id", protect, authorizeRoles("super_admin", "admin"), controller.updateOne);
router.patch("/:id", protect, authorizeRoles("super_admin", "admin"), controller.updateOne);
router.delete("/:id", protect, authorizeRoles("super_admin", "admin"), controller.deleteOne);

module.exports = router;
