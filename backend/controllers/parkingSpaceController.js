const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/sendResponse");
const ParkingSpace = require("../models/ParkingSpace");

exports.getParkingSpace = asyncHandler(async (req, res) => {
  const space = await ParkingSpace.findById(req.params.id);
  if (!space) {
    const error = new Error("Parking space not found.");
    error.statusCode = 404;
    throw error;
  }
  sendResponse(res, 200, "Parking space loaded.", space);
});

exports.getParkingSpaces = asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(1000, Math.max(1, parseInt(req.query.limit) || 10));
  const skip = (page - 1) * limit;
  const [spaces, total] = await Promise.all([
    ParkingSpace.find().sort("spaceNumber").skip(skip).limit(limit),
    ParkingSpace.countDocuments(),
  ]);
  sendResponse(res, 200, "Parking spaces loaded.", { data: spaces, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } });
});

exports.createParkingSpace = asyncHandler(async (req, res) => {
  const space = await ParkingSpace.create(req.body);
  sendResponse(res, 201, "Parking space created successfully.", space);
});

exports.updateParkingSpace = asyncHandler(async (req, res) => {
  const space = await ParkingSpace.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!space) {
    const error = new Error("Parking space not found.");
    error.statusCode = 404;
    throw error;
  }
  sendResponse(res, 200, "Parking space updated successfully.", space);
});

exports.deleteParkingSpace = asyncHandler(async (req, res) => {
  const space = await ParkingSpace.findByIdAndDelete(req.params.id);
  if (!space) {
    const error = new Error("Parking space not found.");
    error.statusCode = 404;
    throw error;
  }
  sendResponse(res, 200, "Parking space deleted successfully.", space);
});
