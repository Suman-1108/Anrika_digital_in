class AppError extends Error {
  constructor(message, statusCode = 500, details = undefined) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

const catchAsync = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

function sendSuccess(res, { statusCode = 200, message = "OK", data = null, pagination = undefined, extra = {} } = {}) {
  const payload = {
    success: true,
    message,
    ...(data !== null ? { data } : {}),
    ...(pagination ? { pagination } : {}),
    ...extra,
  };
  return res.status(statusCode).json(payload);
}

function buildPaginationQuery(query, defaultLimit = 20, maxLimit = 100) {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(maxLimit, Math.max(1, parseInt(query.limit, 10) || defaultLimit));
  const skip = (page - 1) * limit;
  const sortField = typeof query.sortBy === "string" && query.sortBy.trim() ? query.sortBy.trim() : "createdAt";
  const sortOrder = query.order === "asc" ? 1 : -1;
  return { page, limit, skip, sort: { [sortField]: sortOrder } };
}

module.exports = {
  AppError,
  catchAsync,
  sendSuccess,
  buildPaginationQuery,
};
