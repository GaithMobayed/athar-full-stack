"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { authApi } from "../api/authApi";
import { useAuthStore } from "@/lib/store/authStore";

export function useLogout() {
  const router      = useRouter();
  const queryClient = useQueryClient();
  const { clearSession } = useAuthStore();

  return useMutation({
    mutationFn: () => authApi.logout(),

    onSuccess: () => {
      clearSession();
      queryClient.clear(); // wipe all cached queries
      router.push("/login");
      router.refresh();
    },

    onError: () => {
      // Even if the server call fails, clear the client-side session
      clearSession();
      queryClient.clear();
      router.push("/login");
    },
  });
}
