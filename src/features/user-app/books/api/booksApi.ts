import http from "@/lib/http/client";
import type { Book } from "@@/lib/types/book";
import type { PaginatedResult } from "@@/lib/types/pagination";

interface BooksResponse {
  success: boolean;
  data: { books: Book[]; pagination: PaginatedResult<Book>["pagination"] };
}

interface BookResponse {
  success: boolean;
  data: { book: Book };
}

export const publicBooksApi = {
  list: (params: { page: number; limit: number; search: string }) =>
    http
      .get<BooksResponse>("/books", { params })
      .then((response) => ({
        items: response.data.data.books,
        pagination: response.data.data.pagination,
      })),
  get: (id: string) =>
    http
      .get<BookResponse>(`/books/${encodeURIComponent(id)}`)
      .then((response) => response.data),
};
