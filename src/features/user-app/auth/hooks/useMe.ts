"use client";

import { useQuery } from "@tanstack/react-query";
import { authApi } from "../api/authApi";
import { useAuthStore } from "@/lib/store/authStore";

export const ME_QUERY_KEY = ["auth", "me"] as const;

export function useMe() {
  const status = useAuthStore((s) => s.status);

  return useQuery({
    queryKey: ME_QUERY_KEY,
    queryFn: () => authApi.me(),
    // Only fetch when we know there's an authenticated session
    enabled: status === "authenticated",
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: false,
    select: (res) => res.data.user,
  });
}
