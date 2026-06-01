const mongoose = require("mongoose");

const ownerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Owner name is required."],
      trim: true,
      minlength: [2, "Owner name must be at least 2 characters."],
      maxlength: [80, "Owner name cannot exceed 80 characters."],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required."],
      unique: true,
      trim: true,
      match: [/^(078|079|072)\d{7}$/, "Enter a valid Rwandan phone number."],
      maxlength:[10,"phone number can not exced 1o character"],
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: [/^$|^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email address."],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Owner", ownerSchema);
