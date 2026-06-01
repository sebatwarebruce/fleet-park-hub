const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/sendResponse");
const Owner = require("../models/Owner");

exports.getOwner = asyncHandler(async (req, res) => {
  const owner = await Owner.findById(req.params.id);
  if (!owner) {
    const error = new Error("Owner not found.");
    error.statusCode = 404;
    throw error;
  }
  sendResponse(res, 200, "Owner loaded.", owner);
});

exports.getOwners = asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(1000, Math.max(1, parseInt(req.query.limit) || 10));
  const skip = (page - 1) * limit;
  const [owners, total] = await Promise.all([Owner.find().sort("-createdAt").skip(skip).limit(limit), Owner.countDocuments()]);
  sendResponse(res, 200, "Owners loaded.", { data: owners, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } });
});

exports.createOwner = asyncHandler(async (req, res) => {
  const owner = await Owner.create(req.body);
  sendResponse(res, 201, "Owner created successfully.", owner);
});

exports.updateOwner = asyncHandler(async (req, res) => {
  const owner = await Owner.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!owner) {
    const error = new Error("Owner not found.");
    error.statusCode = 404;
    throw error;
  }
  sendResponse(res, 200, "Owner updated successfully.", owner);
});

exports.deleteOwner = asyncHandler(async (req, res) => {
  const owner = await Owner.findByIdAndDelete(req.params.id);
  if (!owner) {
    const error = new Error("Owner not found.");
    error.statusCode = 404;
    throw error;
  }
  sendResponse(res, 200, "Owner deleted successfully.", owner);
});
