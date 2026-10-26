import { NextRequest } from "next/server";
import { adminSigninSchema } from "@/lib/validations/auth";
import { signInWithPassword } from "@server/auth/service";
import {
  authServiceErrorResponse,
  authSessionResponse,
} from "@server/api/auth-response";
import { serverError, validationError } from "@server/api/response";

/**
 * POST /api/auth/admin-signin
 *
 * Body: { email, password }
 *
 * Sets HTTP-only refreshToken cookie.
 * Returns: { accessToken, user: { id, name, email, role } }
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const parsed = adminSigninSchema.safeParse(body);
    if (!parsed.success) return validationError(parsed.error);
    return authSessionResponse(
      await signInWithPassword(parsed.data, true),
    );
  } catch (error) {
    const authError = authServiceErrorResponse(error);
    if (authError) return authError;
    console.error("[POST /api/auth/admin-signin]", error);
    return serverError();
  }
}
