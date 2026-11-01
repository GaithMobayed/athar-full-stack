"use client";

import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { publicBooksApi } from "../api/booksApi";

export const PUBLIC_BOOKS_QUERY_KEY = ["books", "public"] as const;
const BOOKS_PER_BATCH = 12;

export function usePublicBooks(search: string) {
  return useInfiniteQuery({
    queryKey: [...PUBLIC_BOOKS_QUERY_KEY, "pages", search],
    queryFn: ({ pageParam }) =>
      publicBooksApi.list({
        page: pageParam,
        limit: BOOKS_PER_BATCH,
        search,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.pagination.page < lastPage.pagination.totalPages
        ? lastPage.pagination.page + 1
        : undefined,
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
