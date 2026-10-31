import { listBooks } from "@server/books/service";
import { ok } from "@server/api/response";
import { bookErrorResponse } from "@server/books/http";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return ok({ books: await listBooks() });
  } catch (error) {
    return bookErrorResponse(error, "GET /api/books");
  }
}
