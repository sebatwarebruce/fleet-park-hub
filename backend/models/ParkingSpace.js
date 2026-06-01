const mongoose = require("mongoose");

const parkingSpaceSchema = new mongoose.Schema(
  {
    spaceNumber: {
      type: String,
      required: [true, "Space number is required."],
      unique: true,
      uppercase: true,
      trim: true,
      minlength: [2, "Space number must be at least 2 characters."],
      maxlength: [12, "Space number cannot exceed 12 characters."],
      match: [/^[A-Z0-9-]+$/, "Space number can only contain letters, numbers, and hyphens."],
    },
    location: {
      type: String,
      required: [true, "Location is required."],
      trim: true,
      minlength: [2, "Location must be at least 2 characters."],
      maxlength: [80, "Location cannot exceed 80 characters."],
    },
    pricePerDay: {
      type: Number,
      required: [true, "Price per day is required."],
      min: [100, "Price per day must be at least 100 RWF."],
      max: [1000000, "Price per day is too high."],
    },
    status: {
      type: String,
      enum: ["available", "occupied", "maintenance"],
      default: "available",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ParkingSpace", parkingSpaceSchema);
