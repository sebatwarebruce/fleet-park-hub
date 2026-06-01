const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/sendResponse");
const ParkingRecord = require("../models/ParkingRecord");
const Payment = require("../models/Payment");

const populatePayment = (query) =>
  query
    .populate({
      path: "parkingRecord",
      select: "totalAmount paymentStatus parkingDate bus parkingSpace",
      populate: [
        { path: "bus", select: "plateNumber busType" },
        { path: "parkingSpace", select: "spaceNumber location" },
      ],
    })
    .populate("receivedBy", "username role");

exports.getPayment = asyncHandler(async (req, res) => {
  const payment = await populatePayment(Payment.findById(req.params.id));
  if (!payment) {
    const error = new Error("Payment not found.");
    error.statusCode = 404;
    throw error;
  }
  sendResponse(res, 200, "Payment loaded.", payment);
});

exports.getPayments = asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(1000, Math.max(1, parseInt(req.query.limit) || 10));
  const skip = (page - 1) * limit;
  const [payments, total] = await Promise.all([
    populatePayment(Payment.find().sort("-paymentDate").skip(skip).limit(limit)),
    Payment.countDocuments(),
  ]);
  sendResponse(res, 200, "Payments loaded.", { data: payments, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } });
});

exports.createPayment = asyncHandler(async (req, res) => {
  const record = await ParkingRecord.findById(req.body.parkingRecord);
  if (!record) {
    const error = new Error("Parking record not found.");
    error.statusCode = 404;
    throw error;
  }

  if (Number(req.body.amount) > record.totalAmount) {
    const error = new Error("Payment amount cannot exceed the parking total.");
    error.statusCode = 422;
    throw error;
  }

  const payment = await Payment.create({
    ...req.body,
    receivedBy: req.user._id,
  });

  const paidAmount = await Payment.aggregate([
    { $match: { parkingRecord: record._id } },
    { $group: { _id: "$parkingRecord", total: { $sum: "$amount" } } },
  ]);

  if ((paidAmount[0]?.total || 0) >= record.totalAmount) {
    record.paymentStatus = "paid";
    await record.save();
  }

  const populated = await populatePayment(Payment.findById(payment._id));
  sendResponse(res, 201, "Payment recorded successfully.", populated);
});

exports.deletePayment = asyncHandler(async (req, res) => {
  const payment = await Payment.findByIdAndDelete(req.params.id);
  if (!payment) {
    const error = new Error("Payment not found.");
    error.statusCode = 404;
    throw error;
  }

  const record = await ParkingRecord.findById(payment.parkingRecord);
  if (record) {
    record.paymentStatus = "pending";
    await record.save();
  }

  sendResponse(res, 200, "Payment deleted successfully.", payment);
});
