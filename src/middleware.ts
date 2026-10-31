import { NextResponse } from "next/server";

export function middleware(): NextResponse {
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/api/admin/:path*",
  ],
};
