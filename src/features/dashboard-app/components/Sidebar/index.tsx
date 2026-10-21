"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/lib/store/authStore";
import { useLogout } from "@/user-app/auth/hooks/useLogout";

// ─── Nav items ────────────────────────────────────────────────────────────────

interface NavItem {
  label: string;
  href: string;
  icon: string;
}

const navItems: NavItem[] = [
  { label: "الإحصائيات", href: "/dashboard/overview", icon: "📊" },
  { label: "الكتب", href: "/dashboard/books", icon: "📚" },
  { label: "السلاسل", href: "/dashboard/series", icon: "📖" },
  { label: "المشرفون", href: "/dashboard/admins", icon: "👤" },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function Sidebar() {
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);
  const { mutate: logout, isPending } = useLogout();

  return (
    <aside className="flex h-full w-64 flex-col border-l border-gray-200 bg-white">
      {/* Brand */}
      <div className="flex h-16 items-center border-b border-gray-200 px-6">
        <span className="text-2xl font-bold text-emerald-800">أثر</span>
        <span className="mr-2 text-xs text-gray-400">لوحة التحكم</span>
      </div>

      {/* Navigation */}
      <nav
        className="flex-1 overflow-y-auto px-3 py-4"
        aria-label="القائمة الرئيسية"
      >
        <ul className="space-y-1" role="list">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={[
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-emerald-50 text-emerald-800"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
                  ].join(" ")}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span aria-hidden="true">{item.icon}</span>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User info + sign out */}
      <div className="border-t border-gray-200 p-4">
        <div className="mb-3 px-1">
          <p className="truncate text-sm font-medium text-gray-800">
            {user?.name ?? "مشرف"}
          </p>
          <p className="truncate text-xs text-gray-400">{user?.email}</p>
          <span className="mt-1 inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">
            مشرف
          </span>
        </div>
        <button
          onClick={() => logout()}
          disabled={isPending}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors disabled:opacity-50"
        >
          <span aria-hidden="true">🚪</span>
          {isPending ? "جارٍ تسجيل الخروج…" : "تسجيل الخروج"}
        </button>
      </div>
    </aside>
  );
}
