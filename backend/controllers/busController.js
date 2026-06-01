const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/sendResponse");
const Bus = require("../models/Bus");

exports.getBus = asyncHandler(async (req, res) => {
  const bus = await Bus.findById(req.params.id).populate("owner", "name phone");
  if (!bus) {
    const error = new Error("Bus not found.");
    error.statusCode = 404;
    throw error;
  }
  sendResponse(res, 200, "Bus loaded.", bus);
});

exports.getBuses = asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(1000, Math.max(1, parseInt(req.query.limit) || 10));
  const skip = (page - 1) * limit;
  const [buses, total] = await Promise.all([
    Bus.find().populate("owner", "name phone").sort("-createdAt").skip(skip).limit(limit),
    Bus.countDocuments(),
  ]);
  sendResponse(res, 200, "Buses loaded.", { data: buses, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } });
});

exports.createBus = asyncHandler(async (req, res) => {
  const bus = await Bus.create(req.body);
  await bus.populate("owner", "name phone");
  sendResponse(res, 201, "Bus registered successfully.", bus);
});

exports.updateBus = asyncHandler(async (req, res) => {
  const bus = await Bus.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate("owner", "name phone");
  if (!bus) {
    const error = new Error("Bus not found.");
    error.statusCode = 404;
    throw error;
  }
  sendResponse(res, 200, "Bus updated successfully.", bus);
});

exports.deleteBus = asyncHandler(async (req, res) => {
  const bus = await Bus.findByIdAndDelete(req.params.id);
  if (!bus) {
    const error = new Error("Bus not found.");
    error.statusCode = 404;
    throw error;
  }
  sendResponse(res, 200, "Bus deleted successfully.", bus);
});
