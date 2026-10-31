import { NextRequest } from "next/server";
import { getRefreshCookie } from "@server/api/cookies";
import {
  authServiceErrorResponse,
  authSessionResponse,
} from "@server/api/auth-response";
import { refreshSession } from "@server/auth/service";
import { unauthorized, serverError } from "@server/api/response";

export async function POST(req: NextRequest) {
  try {
    const refreshToken = getRefreshCookie(req);
    if (!refreshToken) return unauthorized("No refresh token found");
    return authSessionResponse(await refreshSession(refreshToken));
  } catch (error) {
    const authError = authServiceErrorResponse(error);
    if (authError) return authError;
    console.error("[POST /api/auth/refresh]", error);
    return serverError();
  }
}
