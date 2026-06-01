const { validationResult } = require("express-validator");

const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      message: "Please correct the highlighted fields.",
      data: errors.array().map((error) => ({
        field: error.path,
        message: error.msg,
      })),
    });
  }

  next();
};

const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Server error";
  let data = null;

  if (err.name === "ValidationError") {
    statusCode = 422;
    message = "Validation failed.";
    data = Object.values(err.errors).map((error) => ({
      field: error.path,
      message: error.message,
    }));
  }

  if (err.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyValue || {})[0] || "field";
    message = `${field} already exists.`;
  }

  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid record identifier.";
  }

  res.status(statusCode).json({
    success: false,
    message,
    data,
  });
};

module.exports = { validateRequest, notFound, errorHandler };
