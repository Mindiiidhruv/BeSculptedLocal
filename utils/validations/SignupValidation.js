export const validateSignupField = (name, value, form = {}, isSubmit = false) => {
  if (isSubmit && !value) return "This field is required";
  if (!value) return "";

  switch (name) {
    case "firstName":
    case "lastName":
      if (value.length < 2)
        return `${name} must be at least 2 characters`;
      if (value.length > 100)
        return `${name} must not exceed 100 characters`;
      return "";

    case "email":
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) return "Invalid email format";
      if (value.length < 5) return "Email too short";
      if (value.length > 150) return "Email too long";
      return "";

    case "password":
      const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,32}$/;

      if (!passwordRegex.test(value)) {
        return "Password must include uppercase, lowercase, number & special character";
      }
      return "";

    case "confirmPassword":
      if (!value) return isSubmit ? "This field is required" : "";
      if (value !== form.password) return "Passwords do not match";
      return "";

    default:
      return "";
  }
};

export const validateSignupForm = (form) => {
  const errors = {};

  Object.keys(form).forEach((key) => {
    const error = validateSignupField(key, form[key], form, true);
    if (error) errors[key] = error;
  });

  return errors;
};