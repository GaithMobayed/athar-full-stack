"use client";

import { useAdmins } from "../hooks/useAdmins";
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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-700 border-t-transparent" />
      </div>
    );
  }

  if (isError) {
    return (
      <p className="py-8 text-center text-sm text-red-500">
        حدث خطأ أثناء تحميل قائمة المشرفين
      </p>
    );
  }

  if (!admins?.length) {
    return (
      <p className="py-8 text-center text-sm text-gray-400">
        لا يوجد مشرفون حتى الآن
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        <thead className="bg-gray-50 text-gray-600">
          <tr>
            <th className="px-4 py-3 text-right font-semibold">الاسم</th>
            <th className="px-4 py-3 text-right font-semibold">البريد الإلكتروني</th>
            <th className="px-4 py-3 text-right font-semibold">تاريخ الإنشاء</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {admins.map((admin: AdminUser) => (
            <tr key={admin.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3 font-medium text-gray-800">{admin.name}</td>
              <td className="px-4 py-3 text-gray-500" dir="ltr">{admin.email}</td>
              <td className="px-4 py-3 text-gray-400">
                {admin.createdAt ? formatDate(admin.createdAt) : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
