import { NextRequest, NextResponse } from "next/server";
import {
  extractBearerToken,
  verifyAccessToken,
  DecodedToken,
} from "./tokens";


export type AuthedRequest = NextRequest & { user: DecodedToken };

type RouteHandler = (
  req: AuthedRequest,
  context: { params: Promise<Record<string, string>> }
) => Promise<NextResponse> | NextResponse;

type RoleGuard = "user" | "admin" | "any";


export function withAuth(handler: RouteHandler, role: RoleGuard = "any") {
  return async (
    req: NextRequest,
    context: { params: Promise<Record<string, string>> }
  ): Promise<NextResponse> => {
    const authHeader = req.headers.get("authorization");
    const token = extractBearerToken(authHeader);

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Missing Authorization header" },
        { status: 401 }
      );
    }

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

    if (role === "admin" && decoded.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden. Admin access required." },
        { status: 403 }
      );
    }

    (req as AuthedRequest).user = decoded;
    return handler(req as AuthedRequest, context);
  };
}
