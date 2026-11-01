import http from "@/lib/http/client";
import type { Book, BookWriteInput } from "@@/lib/types/book";
import type { PaginatedResult } from "@@/lib/types/pagination";

interface BooksResponse {
  success: boolean;
  data: { books: Book[]; pagination: PaginatedResult<Book>["pagination"] };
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
  listAdmin: (params: { page: number; limit: number; search: string }) =>
    http.get<BooksResponse>("/admin/books", { params }).then((response) => ({
      items: response.data.data.books,
      pagination: response.data.data.pagination,
    })),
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
