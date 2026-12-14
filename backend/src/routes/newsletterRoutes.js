const express = require("express");
const rateLimit = require("express-rate-limit");
const controller = require("../controllers/dashboardController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const { validate } = require("../middleware/validationMiddleware");
const { newsletterSchema } = require("../validators/schemas");

const router = express.Router();

const subscribeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
});

router.post("/", subscribeLimiter, validate(newsletterSchema), controller.subscribeNewsletter);
router.get("/", protect, authorizeRoles("super_admin", "admin"), controller.getSubscribers);
router.delete("/:id", protect, authorizeRoles("super_admin", "admin"), controller.deleteSubscriber);

module.exports = router;
