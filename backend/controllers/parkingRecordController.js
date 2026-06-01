const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/sendResponse");
const ParkingRecord = require("../models/ParkingRecord");
const ParkingSpace = require("../models/ParkingSpace");

const populateRecord = (query) =>
  query
    .populate({ path: "bus", select: "plateNumber busType owner", populate: { path: "owner", select: "name phone" } })
    .populate("parkingSpace", "spaceNumber location pricePerDay status")
    .populate("createdBy", "username role");

exports.getParkingRecord = asyncHandler(async (req, res) => {
  const record = await populateRecord(ParkingRecord.findById(req.params.id));
  if (!record) {
    const error = new Error("Parking record not found.");
    error.statusCode = 404;
    throw error;
  }
  sendResponse(res, 200, "Parking record loaded.", record);
});

exports.getParkingRecords = asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(1000, Math.max(1, parseInt(req.query.limit) || 10));
  const skip = (page - 1) * limit;
  const [records, total] = await Promise.all([
    populateRecord(ParkingRecord.find().sort("-createdAt").skip(skip).limit(limit)),
    ParkingRecord.countDocuments(),
  ]);
  sendResponse(res, 200, "Parking records loaded.", { data: records, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } });
});

exports.createParkingRecord = asyncHandler(async (req, res) => {
  const space = await ParkingSpace.findById(req.body.parkingSpace);

  if (!space) {
    const error = new Error("Parking space not found.");
    error.statusCode = 404;
    throw error;
  }

  if (space.status !== "available") {
    const error = new Error("This parking space is not available.");
    error.statusCode = 409;
    throw error;
  }

  const totalAmount = Number(space.pricePerDay) * Number(req.body.durationDays);
  const record = await ParkingRecord.create({
    ...req.body,
    totalAmount,
    createdBy: req.user._id,
  });

  space.status = "occupied";
  await space.save();

  const populated = await populateRecord(ParkingRecord.findById(record._id));
  sendResponse(res, 201, "Parking record created successfully.", populated);
});

exports.updateParkingRecord = asyncHandler(async (req, res) => {
  const record = await ParkingRecord.findById(req.params.id);
  if (!record) {
    const error = new Error("Parking record not found.");
    error.statusCode = 404;
    throw error;
  }

  const oldSpaceId = record.parkingSpace.toString();
  const nextSpaceId = req.body.parkingSpace || oldSpaceId;
  const nextDuration = Number(req.body.durationDays || record.durationDays);

  if (nextSpaceId !== oldSpaceId) {
    const nextSpace = await ParkingSpace.findById(nextSpaceId);
    if (!nextSpace || nextSpace.status !== "available") {
      const error = new Error("Selected parking space is not available.");
      error.statusCode = 409;
      throw error;
    }
    await ParkingSpace.findByIdAndUpdate(oldSpaceId, { status: "available" });
    nextSpace.status = "occupied";
    await nextSpace.save();
    record.parkingSpace = nextSpaceId;
    record.totalAmount = nextSpace.pricePerDay * nextDuration;
  } else if (req.body.durationDays) {
    const space = await ParkingSpace.findById(oldSpaceId);
    record.totalAmount = space.pricePerDay * nextDuration;
  }

  record.bus = req.body.bus || record.bus;
  record.durationDays = nextDuration;
  record.parkingDate = req.body.parkingDate || record.parkingDate;
  record.paymentStatus = req.body.paymentStatus || record.paymentStatus;
  record.recordStatus = req.body.recordStatus || record.recordStatus;
  await record.save();

  if (["completed", "cancelled"].includes(record.recordStatus)) {
    await ParkingSpace.findByIdAndUpdate(record.parkingSpace, { status: "available" });
  }

  const populated = await populateRecord(ParkingRecord.findById(record._id));
  sendResponse(res, 200, "Parking record updated successfully.", populated);
});

exports.deleteParkingRecord = asyncHandler(async (req, res) => {
  const record = await ParkingRecord.findByIdAndDelete(req.params.id);
  if (!record) {
    const error = new Error("Parking record not found.");
    error.statusCode = 404;
    throw error;
  }
  await ParkingSpace.findByIdAndUpdate(record.parkingSpace, { status: "available" });
  sendResponse(res, 200, "Parking record deleted successfully.", record);
});
