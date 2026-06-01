const express = require("express");
const { body } = require("express-validator");
const controller = require("../controllers/ownerController");
const { protect } = require("../middleware/authMiddleware");
const { validateRequest } = require("../middleware/errorMiddleware");
const { rwandanPhoneRule } = require("../validators/commonValidators");

const router = express.Router();
const ownerRules = [
  body("name").trim().isLength({ min: 2, max: 80 }).withMessage("Owner name must be 2-80 characters."),
  rwandanPhoneRule(),
  body("email").optional({ checkFalsy: true }).isEmail().withMessage("Enter a valid email address."),
];

router.use(protect);
router.route("/").get(controller.getOwners).post(ownerRules, validateRequest, controller.createOwner);
router.route("/:id").get(controller.getOwner).put(ownerRules, validateRequest, controller.updateOwner).delete(controller.deleteOwner);

module.exports = router;
