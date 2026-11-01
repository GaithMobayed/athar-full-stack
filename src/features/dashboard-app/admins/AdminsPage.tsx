"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import Button from "@@/components/ui/button";
import PageHeader from "@@/components/ui/pageHeader";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import CreateAdminForm from "./components/CreateAdminForm";
import AdminsTable from "./components/AdminsTable";
import { useAdmins } from "./hooks/useAdmins";

export default function AdminsPage() {
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebouncedValue(search, 300);
  const adminsQuery = useAdmins(page, debouncedSearch);

  return (
    <div className="space-y-8" dir="rtl">
      <PageHeader
        title="إدارة المشرفين"
        description="عرض وإضافة حسابات المشرفين في المنصة."
        search={search}
        onSearchChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
        searchLabel="ابحث باسم المشرف أو بريده الإلكتروني"
        searchPlaceholder="ابحث عن مشرف..."
        resultCount={adminsQuery.data?.pagination.total}
        actions={
          <Button
            type="button"
            variant={showForm ? "ghost" : "primary"}
            size="md"
            onClick={() => setShowForm((value) => !value)}
            className="w-full sm:w-auto"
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
        }
      />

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
        <AdminsTable
          admins={adminsQuery.data?.items ?? []}
          pagination={adminsQuery.data?.pagination}
          isLoading={adminsQuery.isLoading}
          isError={adminsQuery.isError}
          search={debouncedSearch}
          page={page}
          onPageChange={setPage}
        />
      </section>
    </div>
  );
}
