import http from "@/lib/http/client";
import type { Book } from "@@/lib/types/book";

interface BooksResponse {
  success: boolean;
  data: { books: Book[] };
}

interface BookResponse {
  success: boolean;
  data: { book: Book };
}

export const publicBooksApi = {
  list: () => http.get<BooksResponse>("/books").then((response) => response.data),
  get: (id: string) =>
    http
      .get<BookResponse>(`/books/${encodeURIComponent(id)}`)
      .then((response) => response.data),
};
