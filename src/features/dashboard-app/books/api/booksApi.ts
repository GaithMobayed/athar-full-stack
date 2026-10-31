import http from "@/lib/http/client";
import type { Book, BookWriteInput } from "@@/lib/types/book";

interface BooksResponse {
  success: boolean;
  data: { books: Book[] };
}

interface BookResponse {
  success: boolean;
  data: { book: Book };
}

interface DeleteBookResponse {
  success: boolean;
  data: { id: string };
}

function toFormData(input: BookWriteInput): FormData {
  const formData = new FormData();
  formData.append("title", input.title);
  formData.append("description", input.description);
  formData.append("author", input.author);
  formData.append("category", input.category);
  if (input.pdfFile) formData.append("pdf", input.pdfFile);
  if (input.coverFile) formData.append("cover", input.coverFile);
  return formData;
}

export const booksApi = {
  listAdmin: () =>
    http.get<BooksResponse>("/admin/books").then((response) => response.data),
  create: (input: BookWriteInput) =>
    http
      .post<BookResponse>("/admin/books", toFormData(input), {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((response) => response.data),
  update: (id: string, input: BookWriteInput) =>
    http
      .patch<BookResponse>(
        `/admin/books/${encodeURIComponent(id)}`,
        toFormData(input),
        { headers: { "Content-Type": "multipart/form-data" } },
      )
      .then((response) => response.data),
  delete: (id: string) =>
    http
      .delete<DeleteBookResponse>(`/admin/books/${encodeURIComponent(id)}`)
      .then((response) => response.data),
};
