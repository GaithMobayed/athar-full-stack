import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/lib/db/mongoose";
import User from "@/models/User";
import { updateProfileSchema } from "@/lib/validations/auth";
import { withAuth, AuthedRequest } from "@/lib/middleware/withAuth";
import {
  ok,
  serverError,
  validationError,
  unauthorized,
} from "@/lib/api/response";

/**
 * GET /api/admin/me
 *
 * Returns the authenticated admin's profile.
 * Protected by withAuth (admin role) — also covered at the edge by middleware.
 *
 * Headers: Authorization: Bearer <accessToken>
 *
 * Returns: { user: { id, name, email, role, createdAt, updatedAt } }
 */
export const GET = withAuth(async (req: AuthedRequest) => {
  try {
    await connectToDatabase();

    const user = await User.findById(req.user.id).select(
      "-password -refreshTokens"
    );

    if (!user) return unauthorized("User not found");

    return ok({
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  } catch (error) {
    console.error("[GET /api/admin/me]", error);
    return serverError();
  }
}, "admin");

/**
 * PATCH /api/admin/me
 *
 * Updates the authenticated admin's own profile.
 * At least one field must be provided. Password is re-hashed if changed.
 *
 * Headers: Authorization: Bearer <accessToken>
 * Body:    { name?, email?, password? }
 *
 * Returns: { user: { id, name, email, role, createdAt, updatedAt } }
 *
 * Status codes:
 *  200 — updated successfully
 *  400 — validation error / no fields provided
 *  401 — not authenticated
 *  409 — new email already in use by another account
 *  500 — unexpected server error
 */
export const PATCH = withAuth(async (req: AuthedRequest) => {
  try {
    await connectToDatabase();

    // ── 1. Validate body ──────────────────────────────────────────────────
    const body = await (req as NextRequest).json().catch(() => ({}));
    const parsed = updateProfileSchema.safeParse(body);
    if (!parsed.success) return validationError(parsed.error);
    const { name, email, password } = parsed.data;

    // ── 2. Build update object ────────────────────────────────────────────
    const updates: Record<string, unknown> = {};
    if (name) updates.name = name;

    if (email) {
      // Ensure the new email isn't already taken by a different account.
      const conflict = await User.findOne({
        email,
        _id: { $ne: req.user.id },
      });
      if (conflict) {
        return (await import("@/lib/api/response")).conflict(
          "This email is already in use by another account"
        );
      }
      updates.email = email;
    }

    if (password) {
      updates.password = await bcrypt.hash(password, 12);
    }

    // ── 3. Apply update ───────────────────────────────────────────────────
    const updated = await User.findByIdAndUpdate(
      req.user.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).select("-password -refreshTokens");

    if (!updated) return unauthorized("User not found");

    return ok({
      user: {
        id: updated._id.toString(),
        name: updated.name,
        email: updated.email,
        role: updated.role,
        createdAt: updated.createdAt,
        updatedAt: updated.updatedAt,
      },
    });
  } catch (error) {
    console.error("[PATCH /api/admin/me]", error);
    return serverError();
  }
}, "admin");
