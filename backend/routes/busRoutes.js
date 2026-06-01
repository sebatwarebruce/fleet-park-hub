const express = require("express");
const { body } = require("express-validator");
const controller = require("../controllers/busController");
const { protect } = require("../middleware/authMiddleware");
const { validateRequest } = require("../middleware/errorMiddleware");
const { rwandanPlateRule } = require("../validators/commonValidators");

const router = express.Router();
const busRules = [
  rwandanPlateRule(),
  body("busType").isIn(["Coaster", "Minibus", "Coach", "Shuttle", "Other"]).withMessage("Invalid bus type."),
  body("capacity").optional().isInt({ min: 1, max: 120 }).withMessage("Capacity must be between 1 and 120."),
  body("owner").isMongoId().withMessage("A valid owner is required."),
];

router.use(protect);
router.route("/").get(controller.getBuses).post(busRules, validateRequest, controller.createBus);
router.route("/:id").get(controller.getBus).put(busRules, validateRequest, controller.updateBus).delete(controller.deleteBus);

module.exports = router;
