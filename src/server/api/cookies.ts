import { NextResponse } from "next/server";

const COOKIE_NAME = "refreshToken";

/**
 * Attaches the refresh token as an HTTP-only cookie to an existing
 * NextResponse. The cookie is scoped to /api/auth so it is only sent
 * on auth-related requests (refresh, logout) — not on every API call.
 */
export function setRefreshCookie(res: NextResponse, token: string): NextResponse {
  res.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/api/auth",   // sent only on /api/auth/* requests
    maxAge: 60 * 60 * 24 * 365, // 1 year — validity controlled by DB presence
  });
  return res;
}

/**
 * Clears the refresh token cookie (used on logout).
 */
export function clearRefreshCookie(res: NextResponse): NextResponse {
  res.cookies.set(COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/api/auth",
    maxAge: 0,
  });
  return res;
}

/**
 * Reads the refresh token from the incoming request cookies.
 * Returns null if absent.
 */
export function getRefreshCookie(req: Request): string | null {
  const cookieHeader = req.headers.get("cookie") ?? "";
  const match = cookieHeader
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${COOKIE_NAME}=`));
  return match ? match.slice(COOKIE_NAME.length + 1) : null;
}
