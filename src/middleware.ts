import { NextRequest, NextResponse } from "next/server";
import {
  verifyTokenEdge,
  extractBearerTokenEdge,
} from "./lib/auth/edge-tokens";

/**
 * Next.js Edge Middleware
 *
 * Strategy (hybrid):
 *
 * - /dashboard/* page routes → always passed through to the client.
 *   The client-side <AdminGuard> reads Zustand (hydrated via AuthBootstrap/refresh)
 *   and handles redirects. Doing hard redirects here races against cookie writes
 *   after login.
 *
 * - /api/admin/* → always verified + admin-role enforced here (no client fallback).
 *
 * - /api/books/download/* → valid token required (any role).
 *
 * Token source: Authorization: Bearer <token>  OR  "accessToken" cookie.
 * Identity headers forwarded: x-user-id, x-user-role, x-user-email.
 */
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isAdminPage = pathname.startsWith("/dashboard");
  const isAdminApi = pathname.startsWith("/api/admin");
  const isUserApi = pathname.startsWith("/api/books/download");

  // Page routes: let them pass — AdminGuard handles auth on the client.
  if (isAdminPage) return NextResponse.next();

  // Nothing to protect beyond this point for other routes.
  if (!isAdminApi && !isUserApi) return NextResponse.next();

  // ── Extract token ──────────────────────────────────────────────────────────
  const authHeader = req.headers.get("authorization");
  let token = extractBearerTokenEdge(authHeader);

  if (!token) {
    token = req.cookies.get("accessToken")?.value ?? null;
  }

  if (!token) {
    return NextResponse.json(
      { success: false, message: "Unauthorized. Please sign in." },
      { status: 401 },
    );
  }

  // ── Verify token ───────────────────────────────────────────────────────────
  const secret = process.env.ACCESS_TOKEN_SECRET;
  if (!secret) {
    console.error("ACCESS_TOKEN_SECRET is not set");
    return NextResponse.json(
      { success: false, message: "Server configuration error." },
      { status: 500 },
    );
  }

  let decoded;
  try {
    decoded = await verifyTokenEdge(token, secret);
  } catch (err: unknown) {
    const isExpired = err instanceof Error && err.name === "TokenExpiredError";
    return NextResponse.json(
      {
        success: false,
        message: isExpired ? "Access token expired." : "Invalid access token.",
      },
      { status: 401 },
    );
  }

  // ── Admin role check ───────────────────────────────────────────────────────
  if (isAdminApi && decoded.role !== "admin") {
    return NextResponse.json(
      { success: false, message: "Forbidden. Admin access required." },
      { status: 403 },
    );
  }

  // ── Forward identity headers ───────────────────────────────────────────────
  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-user-id", decoded.id);
  requestHeaders.set("x-user-role", decoded.role);
  requestHeaders.set("x-user-email", decoded.email);

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/api/admin/:path*",
    "/api/books/download/:path*",
  ],
};
