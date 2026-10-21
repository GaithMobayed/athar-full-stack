"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import { authApi, LoginCredentials } from "../api/authApi";
import { useAuthStore } from "@/lib/store/authStore";

export function useLogin() {
  const router       = useRouter();
  const searchParams = useSearchParams();
  const { setSession, rememberEmail } = useAuthStore();

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => authApi.login(credentials),

    onSuccess: ({ data }) => {
      setSession(data.accessToken, data.user);
      rememberEmail(data.user.email);

      // Redirect to callbackUrl or home
      const callbackUrl = searchParams.get("callbackUrl") ?? "/";
      router.push(callbackUrl);
      router.refresh();
    },
  });
}
