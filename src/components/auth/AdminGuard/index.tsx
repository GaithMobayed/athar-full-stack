"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/authStore";

function Spinner() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-700 border-t-transparent" />
        <p className="text-sm text-gray-500 font-medium">
          جارٍ التحقق من الصلاحيات…
        </p>
      </div>
    </div>
  );
}

export default function AdminGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const status = useAuthStore((s) => s.status);
  const user = useAuthStore((s) => s.user);
  const router = useRouter();

  useEffect(() => {
    if (status === "checking") return;
    if (status === "guest" || user?.role !== "admin") {
      router.replace("/dashboard/login");
    }
  }, [status, user, router]);

  if (status === "checking") return <Spinner />;
  if (status === "guest" || user?.role !== "admin") return <Spinner />;
  return <>{children}</>;
}
