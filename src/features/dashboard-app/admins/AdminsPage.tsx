"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import Button from "@@/components/ui/button";
import CreateAdminForm from "./components/CreateAdminForm";
import AdminsTable from "./components/AdminsTable";

export default function AdminsPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-8" dir="rtl">

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-ink">إدارة المشرفين</h1>
          <p className="mt-1 text-sm text-body">
            عرض وإضافة حسابات المشرفين في المنصة
          </p>
        </div>

        <Button
          type="button"
          variant={showForm ? "ghost" : "primary"}
          size="md"
          onClick={() => setShowForm((v) => !v)}
        >
          {showForm ? (
            <>
              <X aria-hidden className="h-4 w-4" /> إلغاء
            </>
          ) : (
            <>
              <Plus aria-hidden className="h-4 w-4" /> إضافة مشرف
            </>
          )}
        </Button>
      </div>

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

      <section>
        <h2 className="mb-4 text-base font-bold text-ink">المشرفون الحاليون</h2>
        <AdminsTable />
      </section>
    </div>
  );
}
