"use client";

import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { BookWriteInput } from "@@/lib/types/book";
import { booksApi } from "../api/booksApi";

export const ADMIN_BOOKS_QUERY_KEY = ["books", "admin"] as const;
const BOOKS_PER_BATCH = 12;

export function useAdminBooks(search: string) {
  return useInfiniteQuery({
    queryKey: [...ADMIN_BOOKS_QUERY_KEY, "pages", search],
    queryFn: ({ pageParam }) =>
      booksApi.listAdmin({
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

export function useCreateBook() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: BookWriteInput) => booksApi.create(input),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ADMIN_BOOKS_QUERY_KEY }),
  });
}

export function useUpdateBook() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: BookWriteInput }) =>
      booksApi.update(id, input),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ADMIN_BOOKS_QUERY_KEY }),
  });
}

export function useDeleteBook() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => booksApi.delete(id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ADMIN_BOOKS_QUERY_KEY }),
  });
}
