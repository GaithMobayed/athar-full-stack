import { NextRequest, NextResponse } from "next/server";
import {
  extractBearerToken,
  verifyAccessToken,
  DecodedToken,
} from "@/lib/auth/tokens";

// ─── Types ────────────────────────────────────────────────────────────────────

export type AuthedRequest = NextRequest & { user: DecodedToken };

type RouteHandler = (
  req: AuthedRequest,
  context: { params: Promise<Record<string, string>> }
) => Promise<NextResponse> | NextResponse;

type RoleGuard = "user" | "admin" | "any";

// ─── Helper ───────────────────────────────────────────────────────────────────

/**
 * Higher-order wrapper that guards a Route Handler behind JWT authentication.
 *
 * Usage:
 * ```ts
 * export const GET = withAuth(async (req) => {
 *   // req.user is typed as DecodedToken
 *   return ok({ id: req.user.id });
 * });
 *
 * // Admin-only:
 * export const POST = withAuth(handler, "admin");
 * ```
 *
 * @param handler  The Route Handler to protect.
 * @param role     Required role: "any" (default) accepts any valid token,
 *                 "admin" rejects non-admin tokens with 403.
 */
export function withAuth(handler: RouteHandler, role: RoleGuard = "any") {
  return async (
    req: NextRequest,
    context: { params: Promise<Record<string, string>> }
  ): Promise<NextResponse> => {
    // ── 1. Extract Bearer token ───────────────────────────────────────────
    const authHeader = req.headers.get("authorization");
    const token = extractBearerToken(authHeader);

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Missing Authorization header" },
        { status: 401 }
      );
    }

    // ── 2. Verify signature & expiry ──────────────────────────────────────
    let decoded: DecodedToken;
    try {
      decoded = verifyAccessToken(token);
    } catch (err: unknown) {
      const isExpired =
        err instanceof Error && err.name === "TokenExpiredError";
      return NextResponse.json(
        {
          success: false,
          message: isExpired
            ? "Access token expired"
            : "Invalid access token",
        },
        { status: 401 }
      );
    }

    // ── 3. Role check ─────────────────────────────────────────────────────
    if (role === "admin" && decoded.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden. Admin access required." },
        { status: 403 }
      );
    }

    // ── 4. Attach decoded payload and forward to handler ──────────────────
    (req as AuthedRequest).user = decoded;
    return handler(req as AuthedRequest, context);
  };
}
