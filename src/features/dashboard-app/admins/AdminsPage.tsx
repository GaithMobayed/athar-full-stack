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
          <h1 className="text-2xl font-extrabold text-gray-800">إدارة المشرفين</h1>
          <p className="mt-1 text-sm text-gray-500">
            عرض وإضافة حسابات المشرفين في المنصة
          </p>
        </div>

        <button
          onClick={() => setShowForm((v) => !v)}
          className={[
            "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold",
            "transition-colors duration-150",
            showForm
              ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
              : "bg-emerald-700 text-white hover:bg-emerald-800",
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
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-6 shadow-sm">
          <h2 className="mb-5 text-base font-bold text-gray-700">
            إنشاء حساب مشرف جديد
          </h2>
          <div className="max-w-md">
            <CreateAdminForm onSuccess={() => setShowForm(false)} />
          </div>
        </div>
      )}

      {/* ── Admins table ────────────────────────────────────────────── */}
      <section>
        <h2 className="mb-4 text-base font-bold text-gray-700">المشرفون الحاليون</h2>
        <AdminsTable />
      </section>
    </div>
  );
}
