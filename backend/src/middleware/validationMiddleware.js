const { AppError } = require("../utils/apiResponse");

function validate(schema, source = "body") {
  return (req, res, next) => {
    const result = schema.safeParse(req[source]);
    if (!result.success) {
      const issues = result.error.issues.map((i) => ({
        path: i.path.join("."),
        message: i.message,
      }));
      return next(new AppError(issues[0]?.message || "Validation failed.", 400, issues));
    }
    req[source] = result.data;
    next();
  };
}

module.exports = { validate };
