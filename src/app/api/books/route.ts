import { badRequest, ok } from "@server/api/response";
import { parsePaginationParams } from "@server/api/pagination";
import { listBooks } from "@server/books/service";
import { bookErrorResponse } from "@server/books/http";
import type { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const pagination = parsePaginationParams(request.nextUrl.searchParams, 12);
  if (typeof pagination === "string") return badRequest(pagination);

  try {
    const result = await listBooks(pagination);
    return ok({ books: result.items, pagination: result.pagination });
  } catch (error) {
    return bookErrorResponse(error, "GET /api/books");
  }
}
