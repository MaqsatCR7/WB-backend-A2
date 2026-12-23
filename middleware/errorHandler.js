const errorHandler = (err, req, res, next) => {
  console.error("Server Error:", err.stack);
  res.status(err.status || 500).json({
    error: "Internal Server Error",
    message: err.message || "Something went wrong on the server."
  });
};

module.exports = errorHandler;