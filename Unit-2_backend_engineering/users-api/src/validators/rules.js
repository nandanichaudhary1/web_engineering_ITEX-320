export const rules = {
  isString: (value) => typeof value === "string",

  isInteger: (value) =>
    Number.isInteger(value),

  isMoney: (value) =>
    typeof value === "number" &&
    Number.isFinite(value) &&
    value >= 0,

  oneOf: (value, choices) =>
    choices.includes(value),

  isEmail: (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),

  isPassword: (value) =>
    typeof value === "string" &&
    value.length >= 8 &&
    /[A-Z]/.test(value) &&
    /[a-z]/.test(value) &&
    /\d/.test(value) &&
    /[^A-Za-z0-9]/.test(value),

  isPhone: (value) =>
    typeof value === "string" &&
    /^\+?[0-9\s-]{7,20}$/.test(value),

  isPastDate: (value) => {
    const date = new Date(value);

    return (
      !Number.isNaN(date.getTime()) &&
      date < new Date()
    );
  },

  isObject: (value) =>
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value),
};

export const transforms = {
  trim: (value) => value.trim(),

  lowercase: (value) => value.toLowerCase(),

  digitsOnly: (value) => value.replace(/\D/g, ""),
};
