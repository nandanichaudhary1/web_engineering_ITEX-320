import { badRequest } from "../utils/http-error.js";
import { rules, transforms } from "./rules.js";

export function validate(data, schema, options = {}) {
  if (!rules.isObject(data)) {
    throw badRequest("Request body must be an object.");
  }

  const allowedFields = Object.keys(schema);
  const unknownFields = Object.keys(data).filter(
    (field) => !allowedFields.includes(field)
  );

  if (unknownFields.length > 0) {
    throw badRequest("Request contains unknown fields.", {
      errors: unknownFields.map((field) => ({
        field,
        message: "This field is not allowed.",
      })),
    });
  }

  const result = {};
  const errors = [];

  for (const [field, definition] of Object.entries(schema)) {
    const value = data[field];

    if (value === undefined) {
      if (definition.required && !options.partial) {
        errors.push({
          field,
          message: "This field is required.",
        });
      }

      continue;
    }

    let cleanedValue = value;

    if (typeof cleanedValue === "string") {
      cleanedValue = transforms.trim(cleanedValue);
    }

    if (
      definition.transform &&
      transforms[definition.transform]
    ) {
      cleanedValue = transforms[definition.transform](cleanedValue);
    }

    if (
      definition.required &&
      (cleanedValue === "" || cleanedValue === null)
    ) {
      errors.push({
        field,
        message: "This field is required.",
      });

      continue;
    }

    if (!definition.check(cleanedValue)) {
      errors.push({
        field,
        message: definition.message,
      });

      continue;
    }

    result[field] = cleanedValue;
  }

  if (errors.length > 0) {
    throw badRequest("Validation failed.", { errors });
  }

  return result;
}
