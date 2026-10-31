"use client";

import { useQuery } from "@tanstack/react-query";
import { dashboardAuthApi } from "../api/authApi";
import { useAuthStore } from "@/lib/store/authStore";

export const ME_QUERY_KEY = ["admin", "me"] as const;

export function useMe() {
  const status = useAuthStore((s) => s.status);

  return useQuery({
    queryKey: ME_QUERY_KEY,
    queryFn: () => dashboardAuthApi.me(),
    enabled: status === "authenticated",
    staleTime: 5 * 60 * 1000,
    retry: false,
    select: (res) => res.data.user,
  });
}
