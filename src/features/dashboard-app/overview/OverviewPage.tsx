"use client";

import { useAuthStore } from "@/lib/store/authStore";
import { useMe } from "@/user-app/auth/hooks/useMe";

// ─── Stat card ────────────────────────────────────────────────────────────────

interface StatCardProps {
  icon: string;
  label: string;
  value: string;
  color: string;
}

function StatCard({ icon, label, value, color }: StatCardProps) {
  return (
    <div className={`rounded-2xl border bg-white p-6 shadow-sm ${color}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{label}</p>
          <p className="mt-2 text-3xl font-extrabold text-gray-800">{value}</p>
        </div>
        <span className="text-3xl" aria-hidden>{icon}</span>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function OverviewPage() {
  const user    = useAuthStore((s) => s.user);
  const { data: profile, isLoading } = useMe();

  const displayName = profile?.name ?? user?.name ?? "مشرف";

  return (
    <div className="space-y-8" dir="rtl">

      {/* ── Greeting ───────────────────────────────────────────────── */}
      <div className="rounded-2xl bg-linear-to-l from-emerald-700 to-emerald-600 p-6 text-white shadow-md">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            {isLoading ? (
              <div className="h-7 w-48 animate-pulse rounded-lg bg-white/20" />
            ) : (
              <h1 className="text-2xl font-extrabold">
                مرحباً، {displayName} 👋
              </h1>
            )}
            <p className="mt-1 text-sm text-emerald-100">
              أنت في لوحة تحكم أثَر — تفضّل بإدارة المحتوى
            </p>
          </div>
          <div className="rounded-xl bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
            مشرف
          </div>
        </div>
      </div>

      {/* ── Stats grid ─────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon="📚"
          label="إجمالي الكتب"
          value="—"
          color="border-blue-100"
        />
        <StatCard
          icon="📖"
          label="إجمالي السلاسل"
          value="—"
          color="border-purple-100"
        />
        <StatCard
          icon="👤"
          label="المشرفون"
          value="—"
          color="border-emerald-100"
        />
        <StatCard
          icon="🌐"
          label="المستخدمون"
          value="—"
          color="border-amber-100"
        />
      </div>

      {/* ── Quick actions ───────────────────────────────────────────── */}
      <section>
        <h2 className="mb-4 text-base font-bold text-gray-700">إجراءات سريعة</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { href: "/dashboard/admins", icon: "👤", label: "إدارة المشرفين" },
            { href: "/dashboard/books",  icon: "📚", label: "إدارة الكتب" },
            { href: "/dashboard/series", icon: "📖", label: "إدارة السلاسل" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm font-medium text-gray-700 shadow-sm transition-all hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
            >
              <span className="text-xl" aria-hidden>{item.icon}</span>
              {item.label}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
