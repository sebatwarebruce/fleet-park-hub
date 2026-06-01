const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/sendResponse");
const Bus = require("../models/Bus");
const Owner = require("../models/Owner");
const ParkingRecord = require("../models/ParkingRecord");
const ParkingSpace = require("../models/ParkingSpace");
const Payment = require("../models/Payment");

const startOfDay = (date) => {
  const value = date ? new Date(date) : new Date();
  value.setHours(0, 0, 0, 0);
  return value;
};

exports.getDashboardSummary = asyncHandler(async (req, res) => {
  const today = startOfDay();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const [owners, buses, spaces, occupiedSpaces, activeRecords, paymentsToday] = await Promise.all([
    Owner.countDocuments(),
    Bus.countDocuments(),
    ParkingSpace.countDocuments(),
    ParkingSpace.countDocuments({ status: "occupied" }),
    ParkingRecord.countDocuments({ recordStatus: "active" }),
    Payment.aggregate([
      { $match: { paymentDate: { $gte: today, $lt: tomorrow } } },
      { $group: { _id: null, total: { $sum: "$amount" }, count: { $sum: 1 } } },
    ]),
  ]);

  sendResponse(res, 200, "Dashboard summary loaded.", {
    owners,
    buses,
    spaces,
    occupiedSpaces,
    availableSpaces: spaces - occupiedSpaces,
    activeRecords,
    todayIncome: paymentsToday[0]?.total || 0,
    todayPayments: paymentsToday[0]?.count || 0,
  });
});

exports.getDailyIncomeReport = asyncHandler(async (req, res) => {
  const from = startOfDay(req.query.date);
  const to = new Date(from);
  to.setDate(to.getDate() + 1);

  const payments = await Payment.find({ paymentDate: { $gte: from, $lt: to } })
    .populate({
      path: "parkingRecord",
      select: "parkingDate durationDays totalAmount bus parkingSpace",
      populate: [
        { path: "bus", select: "plateNumber busType owner", populate: { path: "owner", select: "name phone" } },
        { path: "parkingSpace", select: "spaceNumber location" },
      ],
    })
    .populate("receivedBy", "username role")
    .sort("-paymentDate");

  const totalIncome = payments.reduce((sum, payment) => sum + payment.amount, 0);

  sendResponse(res, 200, "Daily parking income report loaded.", {
    date: from,
    totalIncome,
    paymentCount: payments.length,
    payments,
  });
});

exports.getReceipt = asyncHandler(async (req, res) => {
  const record = await ParkingRecord.findById(req.params.recordId)
    .populate({ path: "bus", select: "plateNumber busType owner", populate: { path: "owner", select: "name phone" } })
    .populate("parkingSpace", "spaceNumber location pricePerDay");
  const payments = await Payment.find({ parkingRecord: req.params.recordId }).populate("receivedBy", "username role");

  if (!record) {
    const error = new Error("Parking record not found.");
    error.statusCode = 404;
    throw error;
  }

  sendResponse(res, 200, "Parking receipt loaded.", {
    record,
    payments,
    paidAmount: payments.reduce((sum, payment) => sum + payment.amount, 0),
  });
});
