import { rules } from "./rules.js";

export const userSchema = {
  firstName: {
    required: true,
    check: (value) =>
      rules.isString(value) && value.length >= 2,
    message: "First name must contain at least 2 characters.",
  },

  lastName: {
    required: true,
    check: (value) =>
      rules.isString(value) && value.length >= 2,
    message: "Last name must contain at least 2 characters.",
  },

  email: {
    required: true,
    transform: "lowercase",
    check: rules.isEmail,
    message: "Please provide a valid email address.",
  },

  password: {
    required: true,
    check: rules.isPassword,
    message:
      "Password must contain at least 8 characters, including uppercase, lowercase, a number and a special character.",
  },

  phone: {
    required: false,
    check: rules.isPhone,
    message: "Please provide a valid phone number.",
  },

  dateOfBirth: {
    required: false,
    check: rules.isPastDate,
    message: "Date of birth must be a valid date in the past.",
  },

  address: {
    required: false,
    check: (value) =>
      rules.isString(value) && value.length <= 200,
    message: "Address must be 200 characters or fewer.",
  },
};
