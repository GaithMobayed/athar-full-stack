"use client";

import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Download,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useStats } from "./hooks/useStats";
import { motion } from "motion/react";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/motion/variants";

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

function MostDownloadedBookCard({
  book,
  isLoading,
}: {
  book:
    | {
  title: string;
  downloadCount: number;
      }
    | null
    | undefined;
  isLoading: boolean;
}) {
  return (
    <article className="rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-body">الكتاب الأكثر تحميلاً</p>
          {isLoading ? (
            <div
              className="mt-3 h-9 w-32 animate-pulse rounded-lg bg-brand-subtle"
              aria-label="جارٍ التحميل"
            />
          ) : book ? (
            <>
              <p className="mt-3 truncate text-lg font-bold text-ink">
                {book.title}
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-strong">
                <Download aria-hidden className="h-4 w-4" />
                {book.downloadCount.toLocaleString("ar")} تحميل
              </p>
            </>
          ) : (
            <p className="mt-3 text-sm text-muted">لا توجد بيانات تحميل بعد.</p>
          )}
        </div>
      </div>
    </article>
  );
}

export default function OverviewPage() {
  const { data: stats, isLoading: statsLoading } = useStats();

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <section aria-label="ملخص المنصة">
        <h2 className="mb-4 text-lg font-bold text-ink">ملخص المنصة</h2>
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          <motion.div variants={staggerItem}>
            <StatCard
              icon={BookOpen}
              label="إجمالي الكتب"
              value={stats?.totalBooks ?? 0}
              isLoading={statsLoading}
            />
          </motion.div>
          <motion.div variants={staggerItem}>
            <StatCard
              icon={Users}
              label="المشرفون"
              value={stats?.totalAdmins ?? 0}
              isLoading={statsLoading}
            />
          </motion.div>
          <motion.div variants={staggerItem}>
            <StatCard
              icon={Users}
              label="المستخدمون المسجّلون"
              value={stats?.totalUsers ?? 0}
              isLoading={statsLoading}
            />
          </motion.div>
          <motion.div variants={staggerItem}>
            <MostDownloadedBookCard
              book={stats?.mostDownloadedBook}
              isLoading={statsLoading}
            />
          </motion.div>
        </motion.div>
      </section>

      <motion.section
        variants={fadeUp}
        initial="initial"
        animate="animate"
      >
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
      </motion.section>
    </div>
  );
}
