const express = require("express");
const { body } = require("express-validator");
const controller = require("../controllers/paymentController");
const { protect } = require("../middleware/authMiddleware");
const { validateRequest } = require("../middleware/errorMiddleware");

const router = express.Router();
const paymentRules = [
  body("parkingRecord").isMongoId().withMessage("A valid parking record is required."),
  body("amount").isFloat({ min: 1 }).withMessage("Payment amount must be greater than zero."),
  body("method").isIn(["Cash", "Mobile Money", "Card", "Bank Transfer"]).withMessage("Invalid payment method."),
  body("transactionReference").optional({ checkFalsy: true }).isLength({ max: 60 }).withMessage("Reference cannot exceed 60 characters."),
  body("paymentDate").isISO8601().withMessage("Payment date is required."),
];

router.use(protect);
router.route("/").get(controller.getPayments).post(paymentRules, validateRequest, controller.createPayment);
router.route("/:id").get(controller.getPayment).delete(controller.deletePayment);

module.exports = router;
