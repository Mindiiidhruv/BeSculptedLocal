// utils/validationSchema.js
import { z } from "zod";

/** Common password regex (same as backend) */
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,32}$/;
  
/** ================= LOGIN ================= */
export const loginSchema = z.object({
  email: z
    .string({
      required_error: "Email must be a string.",
    })
    .min(5, "Email should have a minimum of 5 characters.")
    .max(150, "Email may have a maximum of 150 characters.")
    .email("Invalid email format."),

  password: z
    .string({
      required_error: "Password must be a string.",
    })
    .min(8, "Password should have a minimum of 8 characters.")
    .max(32, "Password may have a maximum of 32 characters.")
    .regex(
      passwordRegex,
      "Password must include uppercase, lowercase, number, and special character."
    ),
});

/** ================= SIGNUP ================= */
export const signupSchema = z
  .object({
    firstName: z
      .string({
        required_error: "First name must be a string.",
      })
      .min(2, "First name must be at least 2 characters.")
      .max(100, "First name must not exceed 100 characters."),

    lastName: z
      .string({
        required_error: "Last name must be a string.",
      })
      .min(2, "Last name must be at least 2 characters.")
      .max(100, "Last name must not exceed 100 characters."),

    email: z
      .string({
        required_error: "Email must be a string.",
      })
      .min(5, "Email should have a minimum of 5 characters.")
      .max(150, "Email may have a maximum of 150 characters.")
      .email("Invalid email format."),

    password: z
    
      .string({
        required_error: "Password must be a string.",
      })
      .min(8, "Password should have a minimum of 8 characters.")
      .max(32, "Password may have a maximum of 32 characters.")
      .regex(
        passwordRegex,
        "Password must include uppercase, lowercase, number, and special character."
      ),

    confirmPassword: z.string({
      required_error: "Confirm password is required",
    }),
  })
  .refine((data) => data.confirmPassword === data.password, {
    message: "Password and Confirm Password must be the same.",
    path: ["confirmPassword"],
  });