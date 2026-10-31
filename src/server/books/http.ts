import { BookServiceError } from "@server/books/service";
import { badRequest, notFound, serverError } from "@server/api/response";
import type { NextResponse } from "next/server";

export function bookErrorResponse(
  error: unknown,
  route: string,
): NextResponse {
  if (error instanceof BookServiceError) {
    return error.status === 400
      ? badRequest(error.message)
      : notFound(error.message);
  }
  console.error(`[${route}]`, error);
  return serverError();
}
