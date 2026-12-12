import { validate } from "../validators/validate.js";

export function validateBody(schema, options = {}) {
  return (req, res, next) => {
    try {
      req.body = validate(req.body, schema, options);
      next();
    } catch (error) {
      next(error);
    }
  };
}
