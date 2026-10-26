"use client";

import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  BookText,
  Globe2,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useAuthStore } from "@/lib/store/authStore";
import { useMe } from "@/user-app/auth/hooks/useMe";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
}

function StatCard({ icon: Icon, label, value }: StatCardProps) {
  return (
    <article className="rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-body">{label}</p>
          <p className="mt-3 text-3xl font-bold text-ink">{value}</p>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-subtle">
          <Icon
            aria-hidden="true"
            className="h-5 w-5 text-brand-strong"
            strokeWidth={1.75}
          />
        </span>
      </div>
    </article>
  );
}

export default function OverviewPage() {
  const user = useAuthStore((s) => s.user);
  const { data: profile, isLoading } = useMe();
  const displayName = profile?.name ?? user?.name ?? "مشرف";

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <header className="rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div className="min-w-0">
            {isLoading ? (
              <div
                className="h-8 w-48 animate-pulse rounded-lg bg-brand-subtle"
                aria-label="جارٍ تحميل الملف الشخصي"
              />
            ) : (
              <h1 className="text-2xl font-bold text-ink sm:text-3xl">
                مرحباً، {displayName}
              </h1>
            )}
            <p className="mt-2 text-sm leading-relaxed text-body">
              أهلاً بك في لوحة تحكم أثر. يمكنك إدارة المحتوى ومتابعة المنصة من هنا.
            </p>
          </div>
          <div className="shrink-0 rounded-xl bg-brand-subtle px-4 py-2 text-sm font-semibold text-brand-strong">
            مشرف
          </div>
        </div>
      </header>

      <section aria-label="ملخص المنصة">
        <h2 className="mb-4 text-lg font-bold text-ink">ملخص المنصة</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={BookOpen} label="إجمالي الكتب" value="—" />
          <StatCard icon={BookText} label="إجمالي السلاسل" value="—" />
          <StatCard icon={Users} label="المشرفون" value="—" />
          <StatCard icon={Globe2} label="المستخدمون" value="—" />
        </div>
      </section>

      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-ink">إجراءات سريعة</h2>
          <p className="mt-1 text-sm text-body">انتقل مباشرة إلى أقسام الإدارة.</p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {[
            { href: "/dashboard/admins", icon: Users, label: "إدارة المشرفين" },
            { href: "/dashboard/books", icon: BookOpen, label: "إدارة الكتب" },
            { href: "/dashboard/series", icon: BookText, label: "إدارة السلاسل" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 text-sm font-medium text-body shadow-card transition-colors hover:border-brand-border hover:bg-brand-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-subtle">
                  <Icon
                    aria-hidden="true"
                    className="h-5 w-5 text-brand-strong"
                    strokeWidth={1.75}
                  />
                </span>
                <span className="flex-1 text-ink">{item.label}</span>
                <ArrowLeft
                  aria-hidden="true"
                  className="h-4 w-4 text-muted transition-colors group-hover:text-brand-strong"
                />
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
