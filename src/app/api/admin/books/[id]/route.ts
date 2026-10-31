import { withAuth } from "@server/auth/withAuth";
import { badRequest, ok } from "@server/api/response";
import { bookErrorResponse } from "@server/books/http";
import { parseBookFormData } from "@server/books/request";
import { deleteBook, updateBook } from "@server/books/service";
import { isValidObjectId } from "mongoose";

export const dynamic = "force-dynamic";

export const PATCH = withAuth(async (request, { params }) => {
  try {
    const { id } = await params;
    if (!isValidObjectId(id)) return badRequest("معرّف الكتاب غير صالح.");

    const parsed = parseBookFormData(await request.formData(), false);
    if (!parsed.success) return parsed.response;

    const book = await updateBook(
      id,
      parsed.fields,
      parsed.pdfFile,
      parsed.coverFile,
    );
    return ok({ book });
  } catch (error) {
    return bookErrorResponse(error, "PATCH /api/admin/books/:id");
  }
}, "admin");

export const DELETE = withAuth(async (_request, { params }) => {
  try {
    const { id } = await params;
    if (!isValidObjectId(id)) return badRequest("معرّف الكتاب غير صالح.");
    await deleteBook(id);
    return ok({ id });
  } catch (error) {
    return bookErrorResponse(error, "DELETE /api/admin/books/:id");
  }
}, "admin");
