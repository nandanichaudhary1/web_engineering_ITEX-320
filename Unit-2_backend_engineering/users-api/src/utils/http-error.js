export class HttpError extends Error {
  constructor(status, title, detail, options = {}) {
    super(detail);
    this.name = "HttpError";
    this.status = status;
    this.title = title;
    this.type = options.type ?? "about:blank";
    this.errors = options.errors;
  }
}

export const badRequest = (detail, options) =>
  new HttpError(400, "Bad Request", detail, options);

export const notFound = (detail = "The requested resource was not found.") =>
  new HttpError(404, "Not Found", detail);

export const conflict = (detail) =>
  new HttpError(409, "Conflict", detail);
