"use client";

import Link from "next/link";
import Button from "@@/components/ui/button";
import ProfileMenu from "@@/components/auth/ProfileMenu";
import { useAuthStore } from "@/lib/store/authStore";

export default function AuthEntryControl() {
  const status = useAuthStore((s) => s.status);

  if (status === "checking") return null;
  if (status === "authenticated") return <ProfileMenu />;
  return (
    <Link href="/login">
      <Button variant="primary" size="md">
        تسجيل الدخول
      </Button>
    </Link>
  );
}
