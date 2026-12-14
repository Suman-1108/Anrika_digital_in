const express = require("express");
const controller = require("../controllers/careerController");
const { optionalAuth, protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const { validate } = require("../middleware/validationMiddleware");
const { careerSchema } = require("../validators/schemas");

const router = express.Router();

router.get("/", optionalAuth, controller.getJobs);
router.get("/:id", optionalAuth, controller.getJobById);
router.post("/", protect, authorizeRoles("super_admin", "admin"), validate(careerSchema), controller.createJob);
router.put("/:id", protect, authorizeRoles("super_admin", "admin"), validate(careerSchema.partial()), controller.updateJob);
router.patch("/:id", protect, authorizeRoles("super_admin", "admin"), validate(careerSchema.partial()), controller.updateJob);
router.delete("/:id", protect, authorizeRoles("super_admin", "admin"), controller.deleteJob);

module.exports = router;
