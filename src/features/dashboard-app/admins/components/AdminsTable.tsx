"use client";

import { isAxiosError } from "axios";
import { Trash2 } from "lucide-react";
import Alert from "@@/components/ui/alert";
import { useAuthStore } from "@/lib/store/authStore";
import { useAdmins, useDeleteAdmin } from "../hooks/useAdmins";
import type { AdminUser } from "../api/adminApi";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("ar-SA", {
    year:  "numeric",
    month: "short",
    day:   "numeric",
  });
}

export default function AdminsTable() {
  const { data: admins, isLoading, isError } = useAdmins();
  const currentAdminId = useAuthStore((state) => state.user?.id);
  const {
    mutate: deleteAdmin,
    variables: deletingAdminId,
    isPending,
    error: deleteError,
  } = useDeleteAdmin();

  const deleteErrorMessage = isAxiosError<{ message?: string }>(deleteError)
    ? deleteError.response?.data?.message
    : undefined;

  const handleDelete = (admin: AdminUser) => {
    if (
      window.confirm(
        `هل أنت متأكد من حذف حساب المشرف "${admin.name}"؟ لا يمكن التراجع عن هذا الإجراء.`,
      )
    ) {
      deleteAdmin(admin.id);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand border-t-transparent" />
      </div>
    );
  }

  if (isError) {
    return (
      <p className="py-8 text-center text-sm text-danger">
        حدث خطأ أثناء تحميل قائمة المشرفين
      </p>
    );
  }

  if (!admins?.length) {
    return (
      <p className="py-8 text-center text-sm text-muted">
        لا يوجد مشرفون حتى الآن
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {deleteError && (
        <Alert
          type="error"
          message={deleteErrorMessage ?? "حدث خطأ أثناء حذف المشرف"}
        />
      )}
      <div className="overflow-x-auto rounded-xl border border-line">
        <table className="min-w-full divide-y divide-line text-sm">
          <thead className="bg-canvas text-body">
            <tr>
              <th className="px-4 py-3 text-right font-semibold">الاسم</th>
              <th className="px-4 py-3 text-right font-semibold">البريد الإلكتروني</th>
              <th className="px-4 py-3 text-right font-semibold">تاريخ الإنشاء</th>
              <th className="px-4 py-3 text-right font-semibold">الإجراء</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line bg-surface">
            {admins.map((admin: AdminUser) => {
              const isCurrentAdmin = admin.id === currentAdminId;
              const isDeleting = isPending && deletingAdminId === admin.id;

              return (
                <tr key={admin.id} className="transition-colors hover:bg-brand-surface">
                  <td className="px-4 py-3 font-medium text-ink">{admin.name}</td>
                  <td className="px-4 py-3 text-body" dir="rtl">{admin.email}</td>
                  <td className="px-4 py-3 text-muted">
                    {admin.createdAt ? formatDate(admin.createdAt) : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => handleDelete(admin)}
                      disabled={isCurrentAdmin || isPending}
                      title={
                        isCurrentAdmin
                          ? "لا يمكنك حذف حسابك"
                          : "حذف المشرف"
                      }
                      aria-label={`حذف المشرف ${admin.name}`}
                      className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-danger transition-colors hover:bg-danger/10 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Trash2 aria-hidden="true" className="h-4 w-4" />
                      {isDeleting ? "جارٍ الحذف…" : "حذف"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
