"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminApi, CreateAdminInput } from "../api/adminApi";

export const ADMINS_QUERY_KEY = ["admin", "users"] as const;

export function useAdmins(page: number, search: string) {
  return useQuery({
    queryKey: [...ADMINS_QUERY_KEY, page, search],
    queryFn: () => adminApi.listAdmins({ page, limit: 10, search }),
    staleTime: 2 * 60 * 1000,
  });
}

export function useCreateAdmin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateAdminInput) => adminApi.createAdmin(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMINS_QUERY_KEY });
    },
  });
}

export function useDeleteAdmin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => adminApi.deleteAdmin(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMINS_QUERY_KEY });
    },
  });
}
