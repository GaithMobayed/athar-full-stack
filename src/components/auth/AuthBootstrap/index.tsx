"use client";

import { useEffect, useRef } from "react";
import { authApi, type AuthResponse } from "@/user-app/auth/api/authApi";
import { useAuthStore } from "@/lib/store/authStore";

export default function AuthBootstrap({
  children,
}: {
  children: React.ReactNode;
}) {
  const { setSession, clearSession } = useAuthStore();
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    authApi
      .refresh()
      .then((res: AuthResponse) =>
        setSession(res.data.accessToken, res.data.user),
      )
      .catch(() => clearSession());
  }, [setSession, clearSession]);

  return <>{children}</>;
}
