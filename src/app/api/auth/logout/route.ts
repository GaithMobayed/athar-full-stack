import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import User from "@/models/User";
import { extractBearerToken, verifyAccessToken } from "@/lib/auth/tokens";
import { getRefreshCookie, clearRefreshCookie } from "@/lib/api/cookies";
import { ok, unauthorized, serverError } from "@/lib/api/response";

/**
 * POST /api/auth/logout
 *
 * Reads refreshToken from HTTP-only cookie (no body needed).
 * Pass query param ?all=true to invalidate all sessions.
 * Requires valid access token in Authorization header.
 * Clears the refreshToken cookie on success.
 */
export async function POST(req: NextRequest) {
  try {
    await connectToDatabase();

    // ── 1. Authenticate via access token ────────────────────────────────────
    const authHeader = req.headers.get("authorization");
    const accessToken = extractBearerToken(authHeader);
    if (!accessToken) return unauthorized("Missing Authorization header");

    let decoded;
    try {
      decoded = verifyAccessToken(accessToken);
    } catch {
      return unauthorized("Invalid or expired access token");
    }

    // ── 2. Read refresh token from cookie ───────────────────────────────────
    const refreshToken = getRefreshCookie(req);
    const allDevices = req.nextUrl.searchParams.get("all") === "true";

    // ── 3. Invalidate token(s) ──────────────────────────────────────────────
    if (allDevices || !refreshToken) {
      await User.findByIdAndUpdate(decoded.id, { $set: { refreshTokens: [] } });
    } else {
      await User.findByIdAndUpdate(decoded.id, {
        $pull: { refreshTokens: refreshToken },
      });
    }

    // ── 4. Clear cookie ─────────────────────────────────────────────────────
    const res = NextResponse.json(
      {
        success: true,
        data: {
          message: allDevices
            ? "Logged out from all devices"
            : "Logged out successfully",
        },
      },
      { status: 200 },
    );

    return clearRefreshCookie(res);
  } catch (error) {
    console.error("[POST /api/auth/logout]", error);
    return serverError();
  }
}
