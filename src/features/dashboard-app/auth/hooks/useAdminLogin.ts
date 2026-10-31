"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { dashboardAuthApi, type LoginCredentials } from "../api/authApi";
import { useAuthStore } from "@/lib/store/authStore";

export function useAdminLogin() {
  const router = useRouter();
  const { setSession, rememberEmail } = useAuthStore();

  return useMutation({
    mutationFn: (credentials: LoginCredentials) =>
      dashboardAuthApi.adminLogin(credentials),

    onSuccess: ({ data }) => {
      setSession(data.accessToken, data.user);
      rememberEmail(data.user.email);
      router.replace("/dashboard/overview");
      router.refresh();
    },
  });
}
