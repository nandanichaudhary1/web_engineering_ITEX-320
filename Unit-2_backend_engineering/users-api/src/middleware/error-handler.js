export function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  const status = error.status || 500;

  const response = {
    type: error.type || "about:blank",
    title: error.title || "Internal Server Error",
    status,
    detail:
      status === 500
        ? "An unexpected error occurred."
        : error.message,
    instance: req.originalUrl,
  };

  if (error.errors) {
    response.errors = error.errors;
  }

  res
    .status(status)
    .type("application/problem+json")
    .json(response);
}
