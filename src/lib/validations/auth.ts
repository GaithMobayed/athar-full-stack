import { z } from "zod";

// ─── Shared field definitions ─────────────────────────────────────────────────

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

// ─── User schemas ─────────────────────────────────────────────────────────────

/** POST /api/auth/register */
export const registerSchema = z.object({
  name: nameField,
  email: emailField,
  password: passwordField,
});

/** POST /api/auth/user-signin */
export const userSigninSchema = z.object({
  email: emailField,
  password: passwordField,
});

/** POST /api/auth/admin-signin */
export const adminSigninSchema = z.object({
  email: emailField,
  password: passwordField,
});

// ─── Token schemas ────────────────────────────────────────────────────────────

/** POST /api/auth/refresh */
export const refreshSchema = z.object({
  refreshToken: z.string({ required_error: "Refresh token is required" }).min(1),
});

/** POST /api/auth/logout */
export const logoutSchema = z.object({
  refreshToken: z.string({ required_error: "Refresh token is required" }).min(1),
  /** Pass true to invalidate all sessions for this user */
  all: z.boolean().optional().default(false),
});

// ─── Admin management schemas ─────────────────────────────────────────────────

/** POST /api/admin/users — create a new admin */
export const createAdminSchema = z.object({
  name: nameField,
  email: emailField,
  password: passwordField,
});

/** PATCH /api/admin/me — update own profile */
export const updateProfileSchema = z
  .object({
    name: nameField.optional(),
    email: emailField.optional(),
    /** If provided the password will be re-hashed */
    password: passwordField.optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

// ─── Inferred types ───────────────────────────────────────────────────────────

export type RegisterInput = z.infer<typeof registerSchema>;
export type UserSigninInput = z.infer<typeof userSigninSchema>;
export type AdminSigninInput = z.infer<typeof adminSigninSchema>;
export type RefreshInput = z.infer<typeof refreshSchema>;
export type LogoutInput = z.infer<typeof logoutSchema>;
export type CreateAdminInput = z.infer<typeof createAdminSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
