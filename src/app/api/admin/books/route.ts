import { withAuth } from "@server/auth/withAuth";
import { badRequest, created, ok } from "@server/api/response";
import { bookErrorResponse } from "@server/books/http";
import { parseBookFormData } from "@server/books/request";
import { createBook, listBooks } from "@server/books/service";

export const dynamic = "force-dynamic";

export const GET = withAuth(async () => {
  try {
    return ok({ books: await listBooks() });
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
