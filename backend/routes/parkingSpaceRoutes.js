const express = require("express");
const { body } = require("express-validator");
const controller = require("../controllers/parkingSpaceController");
const { protect } = require("../middleware/authMiddleware");
const { validateRequest } = require("../middleware/errorMiddleware");

const router = express.Router();
const spaceRules = [
  body("spaceNumber").trim().matches(/^[A-Z0-9-]{2,12}$/).withMessage("Space number must be 2-12 letters, numbers, or hyphens."),
  body("location").trim().isLength({ min: 2, max: 80 }).withMessage("Location must be 2-80 characters."),
  body("pricePerDay").isFloat({ min: 100, max: 1000000 }).withMessage("Price per day must be at least 100 RWF."),
  body("status").optional().isIn(["available", "occupied", "maintenance"]).withMessage("Invalid status."),
];

router.use(protect);
router.route("/").get(controller.getParkingSpaces).post(spaceRules, validateRequest, controller.createParkingSpace);
router.route("/:id").get(controller.getParkingSpace).put(spaceRules, validateRequest, controller.updateParkingSpace).delete(controller.deleteParkingSpace);

module.exports = router;
