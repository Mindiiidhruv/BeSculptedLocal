export const validateLoginField = (name, value) => {
  if (!value) return "This field is required";

  switch (name) {
    case "email":
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) return "Invalid email format";
      return "";

    case "password":
      if (value.length < 8)
        return "Password must be at least 8 characters";
      return "";

    default:
      return "";
  }
};

export const validateLoginForm = (form) => {
  const errors = {};

  Object.keys(form).forEach((key) => {
    const error = validateLoginField(key, form[key]);
    if (error) errors[key] = error;
  });

  return errors;
};