"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminApi, CreateAdminInput } from "../api/adminApi";

export const ADMINS_QUERY_KEY = ["admin", "users"] as const;

/** Fetches the list of admin accounts */
export function useAdmins() {
  return useQuery({
    queryKey: ADMINS_QUERY_KEY,
    queryFn:  () => adminApi.listAdmins(),
    select:   (res) => res.data.users,
    staleTime: 2 * 60 * 1000,
  });
}

/** Creates a new admin and invalidates the list */
export function useCreateAdmin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateAdminInput) => adminApi.createAdmin(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMINS_QUERY_KEY });
    },
  });
}

/** Deletes an admin and refreshes the list */
export function useDeleteAdmin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => adminApi.deleteAdmin(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMINS_QUERY_KEY });
    },
  });
}
