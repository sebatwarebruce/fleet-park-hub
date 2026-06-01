const { body } = require("express-validator");

const passwordRule = body("password")
  .isLength({ min: 8 })
  .withMessage("Password must be at least 8 characters.")
  .matches(/[A-Z]/)
  .withMessage("Password must contain at least one uppercase letter.")
  .matches(/\d/)
  .withMessage("Password must contain at least one number.");

const rwandanPhoneRule = (field = "phone") =>
  body(field).matches(/^(078|079|072)\d{7}$/).withMessage("Enter a valid Rwandan phone number.");

const rwandanPlateRule = (field = "plateNumber") =>
  body(field).matches(/^R[A-Z]{2}\d{3}[A-Z]$/).withMessage("Use Rwandan plate format RAA123A.");

module.exports = { passwordRule, rwandanPhoneRule, rwandanPlateRule };
