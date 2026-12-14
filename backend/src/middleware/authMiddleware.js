const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { AppError } = require("../utils/apiResponse");

function parseCookies(cookieHeader = "") {
  const cookies = {};
  if (!cookieHeader) return cookies;
  cookieHeader.split(";").forEach((pair) => {
    const idx = pair.indexOf("=");
    if (idx > -1) {
      const key = pair.slice(0, idx).trim();
      const val = pair.slice(idx + 1).trim();
      cookies[key] = decodeURIComponent(val);
    }
  });
  return cookies;
}

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (secret && secret.trim().length >= 12) {
    return secret.trim();
  }
  // Safe dev fallback derived from ADMIN_PASSCODE only if JWT_SECRET isn't configured yet
  if (process.env.NODE_ENV !== "production" && process.env.ADMIN_PASSCODE) {
    return `dev-jwt-${process.env.ADMIN_PASSCODE}`;
  }
  throw new Error("JWT_SECRET environment variable is not configured.");
}

async function protect(req, res, next) {
  try {
    const cookies = parseCookies(req.headers.cookie || "");
    const bearer =
      req.headers.authorization && req.headers.authorization.startsWith("Bearer ")
        ? req.headers.authorization.split(" ")[1]
        : null;

    const token = cookies.anrika_token || bearer;

    if (!token) {
      return next(new AppError("Authentication required. Please log in.", 401));
    }

    const decoded = jwt.verify(token, getJwtSecret());
    const user = await User.findById(decoded.id).select("-password");

    if (!user || !user.isActive) {
      return next(new AppError("Your account is no longer active.", 401));
    }

    req.user = user;
    next();
  } catch (err) {
    next(new AppError("Authentication session is invalid or expired.", 401));
  }
}

async function optionalAuth(req, res, next) {
  try {
    const cookies = parseCookies(req.headers.cookie || "");
    const bearer =
      req.headers.authorization && req.headers.authorization.startsWith("Bearer ")
        ? req.headers.authorization.split(" ")[1]
        : null;
    const token = cookies.anrika_token || bearer;
    if (token) {
      const decoded = jwt.verify(token, getJwtSecret());
      const user = await User.findById(decoded.id).select("-password");
      if (user && user.isActive) req.user = user;
    }
  } catch {
    // Public endpoints proceed as anonymous if token is invalid/absent
  }
  next();
}

module.exports = {
  protect,
  optionalAuth,
  getJwtSecret,
  parseCookies,
};
