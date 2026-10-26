"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/authStore";
import type { authUserType } from "@/lib/store/config";

function Spinner() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand border-t-transparent" />
        <p className="text-sm text-body font-medium">جارٍ التحقق من الجلسة…</p>
      </div>
    </div>
  );
}

type AuthPageGuardProps = {
  children: React.ReactNode;
  /** Role-specific destinations for authenticated users. Defaults to "/". */
  redirectTo?: Partial<Record<authUserType["role"], string>>;
};

export default function AuthPageGuard({
  children,
  redirectTo,
}: AuthPageGuardProps) {
  const status = useAuthStore((s) => s.status);
  const user = useAuthStore((s) => s.user);
  const router = useRouter();

  useEffect(() => {
    if (status === "checking" || status === "guest" || !user) return;
    router.replace(redirectTo?.[user.role] ?? "/");
  }, [status, user, router, redirectTo]);

  if (status === "checking") return <Spinner />;
  if (status === "authenticated" && user) return <Spinner />;
  return <>{children}</>;
}
