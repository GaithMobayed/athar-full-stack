import { NextRequest } from "next/server";
import { unauthorized, serverError } from "@server/api/response";
import { loggedOutResponse } from "@server/api/auth-response";
import { getRefreshCookie } from "@server/api/cookies";
import { extractBearerToken } from "@server/auth/tokens";
import {
  revokeSession,
  verifySessionAccessToken,
} from "@server/auth/service";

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
    const accessToken = extractBearerToken(req.headers.get("authorization"));
    if (!accessToken) return unauthorized("Missing Authorization header");

    let decoded;
    try {
      decoded = verifySessionAccessToken(accessToken);
    } catch {
      return unauthorized("Invalid or expired access token");
    }

    const refreshToken = getRefreshCookie(req);
    const allDevices = req.nextUrl.searchParams.get("all") === "true";

    await revokeSession(decoded.id, refreshToken, allDevices);
    return loggedOutResponse(allDevices);
  } catch (error) {
    console.error("[POST /api/auth/logout]", error);
    return serverError();
  }
}
