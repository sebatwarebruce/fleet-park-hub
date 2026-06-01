const express = require("express");
const { body } = require("express-validator");
const { register, login, me, forgotPassword } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");
const { validateRequest } = require("../middleware/errorMiddleware");
const { passwordRule } = require("../validators/commonValidators");

const router = express.Router();

router.post(
  "/register",
  [
    body("username").trim().isLength({ min: 3, max: 40 }).withMessage("Username must be 3-40 characters."),
    body("email").isEmail().withMessage("Enter a valid email address.").normalizeEmail(),
    passwordRule,
    body("role").optional().isIn(["Admin", "Manager", "Receptionist"]).withMessage("Invalid role."),
  ],
  validateRequest,
  register
);

router.post(
  "/login",
  [
    body("username").trim().notEmpty().withMessage("Username is required."),
    body("password").notEmpty().withMessage("Password is required."),
  ],
  validateRequest,
  login
);

router.post("/forgot-password", [body("email").isEmail().withMessage("Enter a valid email address.")], validateRequest, forgotPassword);
router.get("/me", protect, me);

module.exports = router;
