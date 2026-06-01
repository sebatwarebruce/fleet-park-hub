const express = require("express");
const { body } = require("express-validator");
const controller = require("../controllers/parkingRecordController");
const { protect } = require("../middleware/authMiddleware");
const { validateRequest } = require("../middleware/errorMiddleware");

const router = express.Router();
const recordRules = [
  body("bus").isMongoId().withMessage("A valid bus is required."),
  body("parkingSpace").isMongoId().withMessage("A valid parking space is required."),
  body("parkingDate").isISO8601().withMessage("Parking date is required."),
  body("durationDays").isInt({ min: 1, max: 365 }).withMessage("Duration must be 1-365 days."),
  body("paymentStatus").optional().isIn(["pending", "paid", "waived"]).withMessage("Invalid payment status."),
  body("recordStatus").optional().isIn(["active", "completed", "cancelled"]).withMessage("Invalid record status."),
];

router.use(protect);
router.route("/").get(controller.getParkingRecords).post(recordRules, validateRequest, controller.createParkingRecord);
router.route("/:id").get(controller.getParkingRecord).put(recordRules, validateRequest, controller.updateParkingRecord).delete(controller.deleteParkingRecord);

module.exports = router;
