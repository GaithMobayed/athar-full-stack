"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import { authApi, RegisterCredentials } from "../api/authApi";
import { useAuthStore } from "@/lib/store/authStore";

export function useRegister() {
  const router       = useRouter();
  const searchParams = useSearchParams();
  const { setSession, rememberEmail } = useAuthStore();

  return useMutation({
    mutationFn: (credentials: RegisterCredentials) => authApi.register(credentials),

    onSuccess: ({ data }) => {
      setSession(data.accessToken, data.user);
      rememberEmail(data.user.email);
      console.log(data);
      const callbackUrl = searchParams.get("callbackUrl") ?? "/";
      router.push(callbackUrl);
      router.refresh();
    },
  });
}
