"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, ChartNoAxesColumn, Globe, LogOut, QrCode, User, Users } from "lucide-react";
import Button from "@@/components/ui/button";
import logo from "@@/assests/logo.svg";
import { useAuthStore } from "@/lib/store/authStore";
import { useLogout } from "@/user-app/auth/hooks/useLogout";


interface NavItem {
  label: string;
  href: string;
  icon: typeof ChartNoAxesColumn;
}

const navItems: NavItem[] = [
  { label: "الإحصائيات", href: "/dashboard/overview", icon: ChartNoAxesColumn },
  { label: "الكتب", href: "/dashboard/books", icon: BookOpen },
  { label: "المشرفون", href: "/dashboard/admins", icon: Users },
  { label: "فيديوهات QR", href: "/dashboard/qr-videos", icon: QrCode },
];


export default function Sidebar() {
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);
  const { mutate: logout, isPending } = useLogout();

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-line bg-surface lg:h-full lg:w-64 lg:border-b-0 lg:border-l">
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-6">
        <div className="flex items-center gap-2">
          <Image src={logo} alt="شعار أثر" width={60} height={40} />
          <span className="text-xs text-muted">لوحة التحكم</span>
        </div>
        <Link
          href="/"
          aria-label="العودة إلى الموقع"
          className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-body transition-colors hover:bg-canvas hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted"
        >
          <Globe aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={1.75} />
          <span className="hidden sm:inline">الموقع</span>
        </Link>
      </div>

      <nav
        className="overflow-x-auto px-3 py-3 lg:flex-1 lg:overflow-y-auto lg:overflow-x-hidden lg:py-4"
        aria-label="القائمة الرئيسية"
      >
        <ul className="flex min-w-max gap-1 lg:min-w-0 lg:flex-col" role="list">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={[
                    "flex items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-brand-subtle text-brand-strong"
                      : "text-body hover:bg-canvas hover:text-ink",
                  ].join(" ")}
                  aria-current={isActive ? "page" : undefined}
                >
                  <item.icon aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="flex shrink-0 items-center justify-between gap-3 border-t border-line p-3 lg:block lg:p-4">
        <div className="min-w-0 px-1 lg:mb-3">
          <p className="truncate text-sm font-medium text-ink">
            {user?.name ?? "مشرف"}
          </p>
          <p className="hidden truncate text-xs text-muted lg:block">{user?.email}</p>
          <span className="hidden mt-1 rounded-full bg-brand-subtle px-2 py-0.5 text-xs font-medium text-brand-strong lg:inline-block">
            مشرف
          </span>
        </div>
        <div className="flex shrink-0 flex-col gap-1 lg:w-full">
          <Link
            href="/dashboard/profile"
            className={[
              "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              pathname === "/dashboard/profile"
                ? "bg-brand-subtle text-brand-strong"
                : "text-body hover:bg-canvas hover:text-ink",
            ].join(" ")}
            aria-current={pathname === "/dashboard/profile" ? "page" : undefined}
          >
            <User aria-hidden className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span className="hidden lg:inline">الملف الشخصي</span>
          </Link>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => logout()}
            disabled={isPending}
            className="justify-start lg:w-full"
          >
            <LogOut aria-hidden="true" className="h-4 w-4" />
            {isPending ? "جارٍ تسجيل الخروج…" : "تسجيل الخروج"}
          </Button>
        </div>
      </div>
    </aside>
  );
}
