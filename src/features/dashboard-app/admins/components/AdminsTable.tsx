"use client";

import { isAxiosError } from "axios";
import { Trash2 } from "lucide-react";
import { motion } from "motion/react";
import Alert from "@@/components/ui/alert";
import PaginationControls from "@@/components/ui/PaginationControls";
import Skeleton from "@@/components/ui/skeleton";
import type { PaginationMetadata } from "@@/lib/types/pagination";
import { useAuthStore } from "@/lib/store/authStore";
import { staggerContainer, staggerItem } from "@/lib/motion/variants";
import { useDeleteAdmin } from "../hooks/useAdmins";
import type { AdminUser } from "../api/adminApi";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("ar-SA", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function AdminsTable({
  admins,
  pagination,
  isLoading,
  isError,
  search = "",
  page,
  onPageChange,
}: {
  admins: AdminUser[];
  pagination?: PaginationMetadata;
  isLoading: boolean;
  isError: boolean;
  search?: string;
  page: number;
  onPageChange: (page: number) => void;
}) {
  const pageCount = pagination?.totalPages ?? 0;
  const currentPage = pagination?.page ?? page;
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
      <div role="status" aria-label="جارٍ تحميل المشرفين" className="space-y-3">
        {/* Desktop skeleton table */}
        <div className="hidden overflow-x-auto rounded-xl border border-line md:block">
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
              {Array.from({ length: 4 }).map((_, i) => (
                <tr key={i}>
                  <td className="px-4 py-3"><Skeleton className="h-4 w-24" /></td>
                  <td className="px-4 py-3"><Skeleton className="h-4 w-40" /></td>
                  <td className="px-4 py-3"><Skeleton className="h-4 w-20" /></td>
                  <td className="px-4 py-3"><Skeleton className="h-8 w-16 rounded-lg" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Mobile skeleton cards */}
        <div className="space-y-3 md:hidden">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl border border-line bg-surface p-4 shadow-card"
            >
              <Skeleton className="h-4 w-24" />
              <Skeleton className="mt-2 h-3 w-40" />
              <Skeleton className="mt-2 h-3 w-20" />
            </div>
          ))}
        </div>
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

  if (!admins.length && !search) {
    return (
      <p className="py-8 text-center text-sm text-muted">
        لا يوجد مشرفون حتى الآن
      </p>
    );
  }

  if (!admins.length) {
    return (
      <p className="py-8 text-center text-sm text-muted">
        لا يوجد مشرفون يطابقون البحث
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
      {/* Desktop table */}
      <div className="hidden overflow-x-auto rounded-xl border border-line md:block">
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
                  <td className="px-4 py-3 text-body" dir="ltr">{admin.email}</td>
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
      {/* Mobile cards */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-3 md:hidden"
      >
        {admins.map((admin: AdminUser) => {
          const isCurrentAdmin = admin.id === currentAdminId;
          const isDeleting = isPending && deletingAdminId === admin.id;

          return (
            <motion.div
              key={admin.id}
              variants={staggerItem}
              className="rounded-xl border border-line bg-surface p-4 shadow-card"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-medium text-ink">{admin.name}</p>
                  <p dir="ltr" className="mt-1 truncate text-end text-sm text-body">
                    {admin.email}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {admin.createdAt ? formatDate(admin.createdAt) : "—"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(admin)}
                  disabled={isCurrentAdmin || isPending}
                  title={isCurrentAdmin ? "لا يمكنك حذف حسابك" : "حذف المشرف"}
                  aria-label={`حذف المشرف ${admin.name}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-danger transition-colors hover:bg-danger/10 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Trash2 aria-hidden="true" className="h-4 w-4" />
                  {isDeleting ? "جارٍ الحذف…" : "حذف"}
                </button>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
      <PaginationControls
        page={currentPage}
        pageCount={pageCount}
        onPageChange={onPageChange}
        label="المشرفين"
      />
    </div>
  );
}
