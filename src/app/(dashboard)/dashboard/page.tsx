"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/authStore";

/**
 * /dashboard — smart redirect index.
 * Waits for AuthBootstrap to finish hydrating the store, then:
 *   - authenticated admin → /dashboard/overview
 *   - anyone else         → /dashboard/login
 */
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

  // Neutral spinner while resolving
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-700 border-t-transparent" />
    </div>
  );
}
