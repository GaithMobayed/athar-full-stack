import { NextRequest } from "next/server";
import { updateProfileSchema } from "@/lib/validations/auth";
import { withAuth, type AuthedRequest } from "@server/auth/withAuth";
import {
  getAdminProfile,
  updateAdminProfile,
} from "@server/admin/service";
import {
  conflict,
  ok,
  serverError,
  unauthorized,
  validationError,
} from "@server/api/response";

export const GET = withAuth(async (req: AuthedRequest) => {
  try {
    const user = await getAdminProfile(req.user.id);
    if (!user) return unauthorized("User not found");
    return ok({ user });
  } catch (error) {
    console.error("[GET /api/admin/me]", error);
    return serverError();
  }
}, "admin");

export const PATCH = withAuth(async (req: AuthedRequest) => {
  try {
    const body = await (req as NextRequest).json().catch(() => ({}));
    const parsed = updateProfileSchema.safeParse(body);
    if (!parsed.success) return validationError(parsed.error);

    const result = await updateAdminProfile(req.user.id, parsed.data);
    if (result.kind === "email-conflict") {
      return conflict("This email is already in use by another account");
    }
    if (result.kind === "not-found") return unauthorized("User not found");
    return ok({ user: result.user });
  } catch (error) {
    console.error("[PATCH /api/admin/me]", error);
    return serverError();
  }
}, "admin");
