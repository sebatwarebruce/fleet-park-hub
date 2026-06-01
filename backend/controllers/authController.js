const jwt = require("jsonwebtoken");
const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/sendResponse");
const User = require("../models/User");

const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

const userPayload = (user) => ({
  id: user._id,
  username: user.username,
  email: user.email,
  role: user.role,
  status: user.status,
});

exports.register = asyncHandler(async (req, res) => {
  const user = await User.create(req.body);
  const token = signToken(user);
  sendResponse(res, 201, "Account created successfully.", { user: userPayload(user), token });
});

exports.login = asyncHandler(async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username }).select("+password");

  if (!user || !(await user.comparePassword(password))) {
    const error = new Error("Invalid username or password.");
    error.statusCode = 401;
    throw error;
  }

  if (user.status !== "active") {
    const error = new Error("This account is inactive.");
    error.statusCode = 403;
    throw error;
  }

  const token = signToken(user);
  sendResponse(res, 200, "Logged in successfully.", { user: userPayload(user), token });
});

exports.me = asyncHandler(async (req, res) => {
  sendResponse(res, 200, "Profile loaded.", { user: userPayload(req.user) });
});

exports.forgotPassword = asyncHandler(async (req, res) => {
  sendResponse(res, 200, "If the email exists, a recovery link has been sent.", {
    recoveryLink: "Recovery email service placeholder for exam implementation.",
  });
});
