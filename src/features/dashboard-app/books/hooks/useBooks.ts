"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { BookWriteInput } from "@@/lib/types/book";
import { booksApi } from "../api/booksApi";

export const ADMIN_BOOKS_QUERY_KEY = ["books", "admin"] as const;

export function useAdminBooks() {
  return useQuery({
    queryKey: ADMIN_BOOKS_QUERY_KEY,
    queryFn: () => booksApi.listAdmin(),
    select: (response) => response.data.books,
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
