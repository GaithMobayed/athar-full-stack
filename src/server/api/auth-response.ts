import { NextResponse } from "next/server";
import { clearRefreshCookie, setRefreshCookie } from "./cookies";
import { conflict, forbidden, unauthorized } from "./response";
import { AuthServiceError, type AuthSession } from "../auth/service";

export function authSessionResponse(
  session: AuthSession,
  status = 200,
): NextResponse {
  const { refreshToken, ...data } = session;
  return setRefreshCookie(
    NextResponse.json({ success: true, data }, { status }),
    refreshToken,
  );
}

export function authServiceErrorResponse(error: unknown): NextResponse | null {
  if (!(error instanceof AuthServiceError)) return null;

  switch (error.status) {
    case 401:
      return unauthorized(error.message);
    case 403:
      return forbidden(error.message);
    case 409:
      return conflict(error.message);
  }
}

export function loggedOutResponse(
  allDevices: boolean,
): NextResponse {
  const response = NextResponse.json({
    success: true,
    data: {
      message: allDevices
        ? "Logged out from all devices"
        : "Logged out successfully",
    },
  });
  return clearRefreshCookie(response);
}
