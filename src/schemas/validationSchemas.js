import { z } from "zod";

// Step 1: Personal Info Schema
export const personalInfoSchema = z.object({
  firstName: z
    .string()
    .min(1, "First name is required")
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must be less than 50 characters"),
  lastName: z
    .string()
    .min(1, "Last name is required")
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must be less than 50 characters"),
  dateOfBirth: z
    .string()
    .min(1, "Date of birth is required")
    .refine((date) => {
      const selectedDate = new Date(date);
      const today = new Date();
      const age = today.getFullYear() - selectedDate.getFullYear();
      return age >= 18;
    }, "You must be at least 18 years old"),
});

// Step 2: Account Details Schema
export const accountDetailsSchema = z
  .object({
    email: z
      .string()
      .min(1, "Email is required")
      .email("Please enter a valid email address"),
    password: z
      .string()
      .min(1, "Password is required")
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password must contain at least one uppercase letter, one lowercase letter, and one number",
      ),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

// Complete form schema (for final validation)
export const completeFormSchema = z.object({
  ...personalInfoSchema.shape,
  ...accountDetailsSchema.shape,
});

// Note: In a TypeScript project, you would export types like this:
// export type PersonalInfoFormData = z.infer<typeof personalInfoSchema>;
// export type AccountDetailsFormData = z.infer<typeof accountDetailsSchema>;
// export type CompleteFormData = z.infer<typeof completeFormSchema>;
