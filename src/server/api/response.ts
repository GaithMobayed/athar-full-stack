import { NextResponse } from "next/server";
import { ZodError } from "zod";

// ─── Standard response shapes ─────────────────────────────────────────────────

export function ok<T>(data: T, status = 200): NextResponse {
  return NextResponse.json({ success: true, data }, { status });
}

export function created<T>(data: T): NextResponse {
  return NextResponse.json({ success: true, data }, { status: 201 });
}

export function badRequest(message: string): NextResponse {
  return NextResponse.json({ success: false, message }, { status: 400 });
}

export function unauthorized(message = "Unauthorized"): NextResponse {
  return NextResponse.json({ success: false, message }, { status: 401 });
}

export function notFound(message = "Not found"): NextResponse {
  return NextResponse.json({ success: false, message }, { status: 404 });
}

export function forbidden(message = "Forbidden"): NextResponse {
  return NextResponse.json({ success: false, message }, { status: 403 });
}

export function conflict(message: string): NextResponse {
  return NextResponse.json({ success: false, message }, { status: 409 });
}

export function serverError(message = "Internal server error"): NextResponse {
  return NextResponse.json({ success: false, message }, { status: 500 });
}

// ─── Zod error formatter ──────────────────────────────────────────────────────

/**
 * Converts a ZodError into a flat { field: message } map and returns
 * a 400 response with the validation errors embedded.
 */
export function validationError(error: ZodError): NextResponse {
  const errors = error.errors.reduce<Record<string, string>>((acc, issue) => {
    const key = issue.path.join(".") || "root";
    acc[key] = issue.message;
    return acc;
  }, {});

  return NextResponse.json(
    { success: false, message: "Validation failed", errors },
    { status: 400 }
  );
}
