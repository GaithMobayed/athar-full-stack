"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/authStore";

export default function DashboardIndexPage() {
  const status = useAuthStore((s) => s.status);
  const user = useAuthStore((s) => s.user);
  const router = useRouter();

  useEffect(() => {
    if (status === "checking") return;
    if (status === "authenticated" && user?.role === "admin") {
      router.replace("/dashboard/overview");
    } else {
      router.replace("/dashboard/login");
    }
  }, [status, user, router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand border-t-transparent" />
    </div>
  );
}
