import { getBook } from "@server/books/service";
import { ok } from "@server/api/response";
import { bookErrorResponse } from "@server/books/http";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    return ok({ book: await getBook(id) });
  } catch (error) {
    return bookErrorResponse(error, "GET /api/books/:id");
  }
}
