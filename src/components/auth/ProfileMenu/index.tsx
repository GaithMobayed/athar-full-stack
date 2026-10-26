"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Button from "@@/components/ui/button";
import { useAuthStore } from "@/lib/store/authStore";
import { useLogout } from "@/user-app/auth/hooks/useLogout";

/** Derive up to two initials from a display name (Req 2.1). */
export function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  const first = words[0][0] ?? "";
  const second = words[1]?.[0] ?? "";
  return (first + second).toUpperCase().slice(0, 2);
}

export default function ProfileMenu() {
  const user = useAuthStore((s) => s.user);
  const { mutate: logout, isPending } = useLogout();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Click-outside dismissal (Req 4.2)
  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  if (!user) return null;
  const initials = getInitials(user.name);

  return (
    <div ref={containerRef} className="relative">
      {/* Circular profile button (Req 2.1, 2.2, 2.3) */}
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="حسابي"
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e: KeyboardEvent<HTMLButtonElement>) => {
          if (e.key === "Escape" && open) {
            // Req 4.1
            setOpen(false);
            buttonRef.current?.focus();
          }
        }}
        className="h-11 w-11 rounded-full bg-brand text-white hover:bg-brand-hover
                   transition-colors focus-visible:outline-none focus-visible:ring-2
                   focus-visible:ring-brand focus-visible:ring-offset-2
                   flex items-center justify-center text-sm font-bold select-none"
      >
        {initials}
      </button>

      {/* Dropdown overlay (Req 3.1–3.4, 4.4) */}
      {open && (
        <div
          role="menu"
          className="absolute end-0 top-full mt-2 z-50 w-56 rounded-2xl border
                     border-line bg-surface shadow-raised p-3"
        >
          <div className="px-2 py-2">
            <p className="text-sm font-semibold text-ink">{user.name}</p>
            <p dir="ltr" className="mt-0.5 text-xs text-muted text-end">
              {user.email}
            </p>
          </div>
          <div className="my-1 h-px bg-line" />
          <Button
            role="menuitem"
            type="button"
            variant="ghost"
            fullWidth
            loading={isPending}
            onClick={() => logout()}
          >
            {isPending ? "جارٍ تسجيل الخروج…" : "تسجيل الخروج"}
          </Button>
        </div>
      )}
    </div>
  );
}
