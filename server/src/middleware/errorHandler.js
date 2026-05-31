export function errorHandler(error, _req, res, _next) {
  const status = error.status || 500;
  res.status(status).json({
    success: false,
    error: {
      message: error.message || "Internal server error",
      details: error.details || undefined
    }
  });
}
