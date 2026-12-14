const express = require("express");
const rateLimit = require("express-rate-limit");
const controller = require("../controllers/contactController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const { validate } = require("../middleware/validationMiddleware");
const { contactSchema } = require("../validators/schemas");

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: "Too many inquiry submissions. Please try again later." },
});

router.post("/", contactLimiter, validate(contactSchema), controller.submitContact);
router.get("/", protect, authorizeRoles("super_admin", "admin"), controller.getContacts);
router.get("/:id", protect, authorizeRoles("super_admin", "admin"), controller.getContactById);
router.put("/:id", protect, authorizeRoles("super_admin", "admin"), controller.updateContact);
router.patch("/:id", protect, authorizeRoles("super_admin", "admin"), controller.updateContact);
router.delete("/:id", protect, authorizeRoles("super_admin", "admin"), controller.deleteContact);

module.exports = router;
