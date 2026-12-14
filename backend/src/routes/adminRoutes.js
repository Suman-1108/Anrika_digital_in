const express = require("express");
const rateLimit = require("express-rate-limit");
const dashboard = require("../controllers/dashboardController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const { uploadImage } = require("../middleware/uploadMiddleware");
const { validate } = require("../middleware/validationMiddleware");
const { chatbotSchema } = require("../validators/schemas");

const adminRouter = express.Router();
adminRouter.use(protect, authorizeRoles("super_admin", "admin"));
adminRouter.get("/dashboard", dashboard.getDashboardStats);
adminRouter.post("/upload", uploadImage.single("file"), dashboard.uploadMediaHandler);

const settingsRouter = express.Router();
settingsRouter.get("/", protect, authorizeRoles("super_admin", "admin"), dashboard.getSettings);
settingsRouter.get("/:key", dashboard.getSettingByKey);
settingsRouter.post("/", protect, authorizeRoles("super_admin", "admin"), dashboard.upsertSetting);
settingsRouter.put("/:key", protect, authorizeRoles("super_admin", "admin"), dashboard.upsertSetting);
settingsRouter.delete("/:key", protect, authorizeRoles("super_admin"), dashboard.deleteSetting);

const chatbotLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: "Too many messages. Please pause briefly." },
});

const chatbotRouter = express.Router();
chatbotRouter.post("/message", chatbotLimiter, validate(chatbotSchema), dashboard.postChatbotMessage);

module.exports = {
  adminRouter,
  settingsRouter,
  chatbotRouter,
};
