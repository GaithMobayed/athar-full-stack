"use client";

import { useQuery } from "@tanstack/react-query";
import { publicBooksApi } from "../api/booksApi";

export const PUBLIC_BOOKS_QUERY_KEY = ["books", "public"] as const;

export function usePublicBooks() {
  return useQuery({
    queryKey: PUBLIC_BOOKS_QUERY_KEY,
    queryFn: () => publicBooksApi.list(),
    select: (response) => response.data.books,
  });
}

export function usePublicBook(id: string) {
  return useQuery({
    queryKey: [...PUBLIC_BOOKS_QUERY_KEY, id],
    queryFn: () => publicBooksApi.get(id),
    select: (response) => response.data.book,
    enabled: Boolean(id),
  });
}
