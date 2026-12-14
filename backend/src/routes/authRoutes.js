const express = require("express");
const rateLimit = require("express-rate-limit");
const { login, logout, getMe, changePassword, createAdminUser } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const { validate } = require("../middleware/validationMiddleware");
const { loginSchema, changePasswordSchema, createAdminSchema } = require("../validators/schemas");

const router = express.Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: "Too many login attempts. Please try again shortly." },
});

router.post("/login", authLimiter, validate(loginSchema), login);
router.post("/logout", logout);
router.get("/me", protect, getMe);
router.patch("/password", protect, validate(changePasswordSchema), changePassword);
router.post("/users", protect, authorizeRoles("super_admin"), validate(createAdminSchema), createAdminUser);

module.exports = router;
