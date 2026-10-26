"use client";

import { useState } from "react";
import CreateAdminForm from "./components/CreateAdminForm";
import AdminsTable from "./components/AdminsTable";

export default function AdminsPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-8" dir="rtl">

      {/* ── Page header ────────────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-ink">إدارة المشرفين</h1>
          <p className="mt-1 text-sm text-body">
            عرض وإضافة حسابات المشرفين في المنصة
          </p>
        </div>

        <button
          onClick={() => setShowForm((v) => !v)}
          className={[
            "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold",
            "transition-colors duration-150",
            showForm
              ? "bg-canvas text-body hover:bg-line"
              : "bg-brand text-white hover:bg-brand-hover",
          ].join(" ")}
        >
          {showForm ? (
            <>
              <span aria-hidden>✕</span> إلغاء
            </>
          ) : (
            <>
              <span aria-hidden>+</span> إضافة مشرف
            </>
          )}
        </button>
      </div>

      {/* ── Create form (collapsible) ───────────────────────────────── */}
      {showForm && (
        <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-card">
          <h2 className="mb-5 text-base font-bold text-ink">
            إنشاء حساب مشرف جديد
          </h2>
          <div className="max-w-md">
            <CreateAdminForm onSuccess={() => setShowForm(false)} />
          </div>
        </div>
      )}

      {/* ── Admins table ────────────────────────────────────────────── */}
      <section>
        <h2 className="mb-4 text-base font-bold text-ink">المشرفون الحاليون</h2>
        <AdminsTable />
      </section>
    </div>
  );
}
