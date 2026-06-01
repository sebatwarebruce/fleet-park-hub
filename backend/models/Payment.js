const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    parkingRecord: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ParkingRecord",
      required: [true, "Parking record is required."],
    },
    amount: {
      type: Number,
      required: [true, "Payment amount is required."],
      min: [1, "Payment amount must be greater than zero."],
    },
    method: {
      type: String,
      required: [true, "Payment method is required."],
      enum: ["Cash", "Mobile Money", "Card", "Bank Transfer"],
    },
    transactionReference: {
      type: String,
      trim: true,
      maxlength: [60, "Reference cannot exceed 60 characters."],
    },
    paymentDate: {
      type: Date,
      required: [true, "Payment date is required."],
      default: Date.now,
    },
    receivedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Receiver is required."],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema);
