import { z } from "zod";


const emailField = z
  .string({ required_error: "Email is required" })
  .email("Invalid email address")
  .toLowerCase()
  .trim();

const passwordField = z
  .string({ required_error: "Password is required" })
  .min(8, "Password must be at least 8 characters")
  .max(128, "Password is too long");

const nameField = z
  .string({ required_error: "Name is required" })
  .min(2, "Name must be at least 2 characters")
  .max(80, "Name must be at most 80 characters")
  .trim();


export const registerSchema = z.object({
  name: nameField,
  email: emailField,
  password: passwordField,
});

export const userSigninSchema = z.object({
  email: emailField,
  password: passwordField,
});

export const adminSigninSchema = z.object({
  email: emailField,
  password: passwordField,
});


export const refreshSchema = z.object({
  refreshToken: z.string({ required_error: "Refresh token is required" }).min(1),
});

export const logoutSchema = z.object({
  refreshToken: z.string({ required_error: "Refresh token is required" }).min(1),
  all: z.boolean().optional().default(false),
});


export const createAdminSchema = z.object({
  name: nameField,
  email: emailField,
  password: passwordField,
});

export const updateProfileSchema = z
  .object({
    name: nameField.optional(),
    email: emailField.optional(),
    password: passwordField.optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });


export type RegisterInput = z.infer<typeof registerSchema>;
export type UserSigninInput = z.infer<typeof userSigninSchema>;
export type AdminSigninInput = z.infer<typeof adminSigninSchema>;
export type RefreshInput = z.infer<typeof refreshSchema>;
export type LogoutInput = z.infer<typeof logoutSchema>;
export type CreateAdminInput = z.infer<typeof createAdminSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
