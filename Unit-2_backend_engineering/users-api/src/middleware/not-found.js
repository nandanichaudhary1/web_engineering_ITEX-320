import { notFound } from "../utils/http-error.js";

export function notFoundHandler(req, res, next) {
  next(notFound(`Route ${req.method} ${req.originalUrl} was not found.`));
}
