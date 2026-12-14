const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { getJwtSecret } = require("../middleware/authMiddleware");
const { AppError, catchAsync, sendSuccess } = require("../utils/apiResponse");

function signToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, getJwtSecret(), {
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  });
}

function getCookieOptions() {
  const isProd = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    maxAge: 24 * 60 * 60 * 1000,
    path: "/",
  };
}

const login = catchAsync(async (req, res, next) => {
  const { email, password, passcode } = req.body;

  let user = null;

  if (email && password) {
    user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
    if (!user || !(await user.comparePassword(password))) {
      return next(new AppError("Invalid email or password.", 401));
    }
  } else if (passcode) {
    const serverPasscode = (process.env.ADMIN_PASSCODE || "").trim();
    if (!serverPasscode) {
      return next(new AppError("ADMIN_PASSCODE is not configured on the server.", 500));
    }
    if (passcode.trim() !== serverPasscode) {
      return next(new AppError("Incorrect Atelier Passcode.", 401));
    }
    user = await User.findOne({ role: "super_admin", isActive: true }).sort({ createdAt: 1 });
    if (!user) {
      return next(new AppError("Super Admin account not initialized.", 500));
    }
  } else {
    return next(new AppError("Provide login credentials.", 400));
  }

  if (!user.isActive) {
    return next(new AppError("This administrator account is disabled.", 403));
  }

  user.lastLoginAt = new Date();
  await user.save({ validateBeforeSave: false });

  const token = signToken(user);
  res.cookie("anrika_token", token, getCookieOptions());

  sendSuccess(res, {
    message: "Authenticated successfully.",
    data: {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    },
  });
});

const logout = catchAsync(async (req, res) => {
  res.clearCookie("anrika_token", { path: "/" });
  sendSuccess(res, { message: "Logged out successfully." });
});

const getMe = catchAsync(async (req, res) => {
  sendSuccess(res, {
    data: {
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
        lastLoginAt: req.user.lastLoginAt,
      },
    },
  });
});

const changePassword = catchAsync(async (req, res, next) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id).select("+password");
  if (!user || !(await user.comparePassword(currentPassword))) {
    return next(new AppError("Current password is incorrect.", 401));
  }
  user.password = newPassword;
  await user.save();
  sendSuccess(res, { message: "Password updated successfully." });
});

const createAdminUser = catchAsync(async (req, res, next) => {
  const { name, email, password, role } = req.body;
  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    return next(new AppError("An administrator with this email already exists.", 409));
  }
  const created = await User.create({ name, email, password, role });
  sendSuccess(res, {
    statusCode: 201,
    message: "Administrator created.",
    data: {
      id: created._id,
      name: created.name,
      email: created.email,
      role: created.role,
    },
  });
});

module.exports = {
  login,
  logout,
  getMe,
  changePassword,
  createAdminUser,
};
