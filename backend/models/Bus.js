const mongoose = require("mongoose");

const busSchema = new mongoose.Schema(
  {
    plateNumber: {
      type: String,
      required: [true, "Plate number is required."],
      unique: true,
      uppercase: true,
      trim: true,
      match: [/^R[A-Z]{2}\d{3}[A-Z]$/, "Use Rwandan plate format RAA123A."],
    },
    busType: {
      type: String,
      required: [true, "Bus type is required."],
      enum: ["Coaster", "Minibus", "Coach", "Shuttle", "Other"],
    },
    capacity: {
      type: Number,
      min: [1, "Capacity must be at least 1."],
      max: [120, "Capacity cannot exceed 120."],
      default: 30,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Owner",
      required: [true, "Bus owner is required."],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Bus", busSchema);
