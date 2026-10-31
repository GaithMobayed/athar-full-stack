"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Download,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useAuthStore } from "@/lib/store/authStore";
import { useMe } from "@/dashboard-app/auth/hooks/useMe";
import { useStats } from "./hooks/useStats";


interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  isLoading?: boolean;
}

function StatCard({ icon: Icon, label, value, isLoading }: StatCardProps) {
  return (
    <article className="rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-body">{label}</p>
          {isLoading ? (
            <div
              className="mt-3 h-9 w-20 animate-pulse rounded-lg bg-brand-subtle"
              aria-label="جارٍ التحميل"
            />
          ) : (
            <p className="mt-3 text-3xl font-bold text-ink">{value}</p>
          )}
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
  const { data: profile, isLoading: profileLoading } = useMe();
  const { data: stats, isLoading: statsLoading } = useStats();
  const displayName = profile?.name ?? user?.name ?? "مشرف";

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <header className="rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div className="min-w-0">
            {profileLoading ? (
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
              أهلاً بك في لوحة تحكم أثر. يمكنك إدارة المحتوى ومتابعة المنصة من
              هنا.
            </p>
          </div>
          <div className="shrink-0 rounded-xl bg-brand-subtle px-4 py-2 text-sm font-semibold text-brand-strong">
            مشرف
          </div>
        </div>
      </header>

      <section aria-label="ملخص المنصة">
        <h2 className="mb-4 text-lg font-bold text-ink">ملخص المنصة</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard
            icon={BookOpen}
            label="إجمالي الكتب"
            value={stats?.totalBooks ?? 0}
            isLoading={statsLoading}
          />
          <StatCard
            icon={Users}
            label="المشرفون"
            value={stats?.totalAdmins ?? 0}
            isLoading={statsLoading}
          />
          <StatCard
            icon={Users}
            label="المستخدمون المسجّلون"
            value={stats?.totalUsers ?? 0}
            isLoading={statsLoading}
          />
        </div>
      </section>

      <section aria-label="الكتاب الأكثر تحميلاً">
        <h2 className="mb-4 text-lg font-bold text-ink">
          الكتاب الأكثر تحميلاً
        </h2>
        {statsLoading ? (
          <div className="h-28 animate-pulse rounded-2xl bg-brand-subtle" />
        ) : stats?.mostDownloadedBook ? (
          <div className="flex items-center gap-5 rounded-2xl border border-brand-border bg-brand-surface p-5 shadow-card">
            {stats.mostDownloadedBook.coverUrl ? (
              <Image
                src={stats.mostDownloadedBook.coverUrl}
                alt={`غلاف ${stats.mostDownloadedBook.title}`}
                width={64}
                height={80}
                className="h-20 w-16 shrink-0 rounded-lg object-cover"
              />
            ) : (
              <div className="flex h-20 w-16 shrink-0 items-center justify-center rounded-lg bg-brand-subtle">
                <BookOpen
                  aria-hidden
                  className="h-7 w-7 text-brand-strong"
                  strokeWidth={1.5}
                />
              </div>
            )}
            <div className="min-w-0">
              <p className="truncate text-base font-bold text-ink">
                {stats.mostDownloadedBook.title}
              </p>
              <p className="mt-0.5 text-sm text-body">
                {stats.mostDownloadedBook.author}
              </p>
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-sm font-semibold text-brand-strong shadow-sm">
                <Download aria-hidden className="h-3.5 w-3.5" />
                {stats.mostDownloadedBook.downloadCount.toLocaleString("ar")}{" "}
                تحميل
              </div>
            </div>
            <div className="mr-auto shrink-0">
              <TrendingUp
                aria-hidden
                className="h-8 w-8 text-brand"
                strokeWidth={1.5}
              />
            </div>
          </div>
        ) : (
          <p className="rounded-2xl border border-line bg-surface p-5 text-sm text-muted shadow-card">
            لا توجد بيانات تحميل بعد.
          </p>
        )}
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
            { href: "/dashboard/qr-videos", icon: Download, label: "فيديوهات QR" },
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
