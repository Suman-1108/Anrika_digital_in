const express = require("express");
const controller = require("../controllers/testimonialController");
const { optionalAuth, protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/", optionalAuth, controller.getAll);
router.get("/:id", optionalAuth, controller.getOne);
router.post("/", protect, authorizeRoles("super_admin", "admin"), controller.createOne);
router.put("/:id", protect, authorizeRoles("super_admin", "admin"), controller.updateOne);
router.patch("/:id", protect, authorizeRoles("super_admin", "admin"), controller.updateOne);
router.delete("/:id", protect, authorizeRoles("super_admin", "admin"), controller.deleteOne);

module.exports = router;
