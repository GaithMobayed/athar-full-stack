import { withAuth } from "@server/auth/withAuth";
import { badRequest, created, ok } from "@server/api/response";
import { parsePaginationParams } from "@server/api/pagination";
import { bookErrorResponse } from "@server/books/http";
import { parseBookFormData } from "@server/books/request";
import { createBook, listBooks } from "@server/books/service";

export const dynamic = "force-dynamic";

export const GET = withAuth(async (request) => {
  const pagination = parsePaginationParams(request.nextUrl.searchParams, 12);
  if (typeof pagination === "string") return badRequest(pagination);

  try {
    const result = await listBooks(pagination);
    return ok({ books: result.items, pagination: result.pagination });
  } catch (error) {
    return bookErrorResponse(error, "GET /api/admin/books");
  }
}, "admin");

export const POST = withAuth(async (request) => {
  try {
    const formData = await request.formData();
    const parsed = parseBookFormData(formData, true);
    if (!parsed.success) return parsed.response;
    if (!parsed.pdfFile) {
      return badRequest("ملف الكتاب بصيغة PDF مطلوب.");
    }

    const book = await createBook(parsed.fields, parsed.pdfFile, parsed.coverFile);
    return created({ book });
  } catch (error) {
    return bookErrorResponse(error, "POST /api/admin/books");
  }
}, "admin");
