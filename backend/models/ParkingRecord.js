const mongoose = require("mongoose");

const parkingRecordSchema = new mongoose.Schema(
  {
    bus: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Bus",
      required: [true, "Bus is required."],
    },
    parkingSpace: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ParkingSpace",
      required: [true, "Parking space is required."],
    },
    parkingDate: {
      type: Date,
      required: [true, "Parking date is required."],
      default: Date.now,
    },
    durationDays: {
      type: Number,
      required: [true, "Duration is required."],
      min: [1, "Duration must be at least 1 day."],
      max: [365, "Duration cannot exceed 365 days."],
    },
    totalAmount: {
      type: Number,
      required: [true, "Total amount is required."],
      min: [0, "Total amount cannot be negative."],
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "waived"],
      default: "pending",
    },
    recordStatus: {
      type: String,
      enum: ["active", "completed", "cancelled"],
      default: "active",
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ParkingRecord", parkingRecordSchema);
