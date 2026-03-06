export default function errorHandler(err, req, res, next) {
  const status = err.statusCode || 500;

  if (err.name === "ValidationError") {
    return res.status(400).json({
      error: "Validation Error",
      details: Object.values(err.errors).map(e => e.message),
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ error: "Invalid id format" });
  }

  if (err.code === 11000) {
    return res.status(409).json({
      error: "Duplicate value",
      details: err.keyValue,
    });
  }

  return res.status(status).json({
    error: err.message || "Server error",
  });
}