"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuthStore } from "@/lib/store/authStore";

function Spinner() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-(--color-athar-bg)">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-(--color-athar-primary) border-t-transparent" />
        <p className="text-sm text-(--color-athar-text-muted) font-medium">
          جارٍ التحقق من الجلسة…
        </p>
      </div>
    </div>
  );
}

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const status = useAuthStore((s) => s.status);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (status === "guest") {
      router.replace(`/login?callbackUrl=${encodeURIComponent(pathname)}`);
    }
  }, [status, router, pathname]);

  if (status === "checking") return <Spinner />;
  if (status === "guest") return <Spinner />;
  return <>{children}</>;
}
