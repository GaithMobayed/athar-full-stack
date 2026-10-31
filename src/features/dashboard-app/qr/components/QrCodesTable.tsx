"use client";

import { Eye, Pencil, Trash2 } from "lucide-react";
import Alert from "@@/components/ui/alert";
import type { QrCode } from "@@/lib/types/qr";

interface QrCodesTableProps {
  qrCodes: QrCode[];
  deletingId?: string;
  deleteError?: string;
  onPreview: (qr: QrCode) => void;
  onEdit: (qr: QrCode) => void;
  onDelete: (qr: QrCode) => void;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("ar-SA", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function QrCodesTable({
  qrCodes,
  deletingId,
  deleteError,
  onPreview,
  onEdit,
  onDelete,
}: QrCodesTableProps) {
  if (!qrCodes.length) {
    return (
      <p className="rounded-2xl border border-line bg-surface p-8 text-center text-sm text-muted shadow-card">
        لا توجد رموز QR بعد. أنشئ أول رمز الآن.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {deleteError && <Alert type="error" message={deleteError} />}
      <div className="overflow-x-auto rounded-xl border border-line">
        <table className="min-w-full divide-y divide-line text-sm">
          <thead className="bg-canvas text-body">
            <tr>
              <th className="px-4 py-3 text-right font-semibold">الاسم</th>
              <th className="px-4 py-3 text-right font-semibold">رابط الوجهة</th>
              <th className="px-4 py-3 text-right font-semibold">الرمز (Slug)</th>
              <th className="px-4 py-3 text-right font-semibold">تاريخ الإنشاء</th>
              <th className="px-4 py-3 text-right font-semibold">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line bg-surface">
            {qrCodes.map((qr) => {
              const isDeleting = deletingId === qr.id;
              return (
                <tr
                  key={qr.id}
                  className="transition-colors hover:bg-brand-surface"
                >
                  <td className="px-4 py-3 font-medium text-ink">
                    {qr.label}
                  </td>
                  <td className="max-w-xs px-4 py-3">
                    <a
                      href={qr.destinationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="block truncate text-brand-strong underline-offset-2 hover:underline"
                    >
                      {qr.destinationUrl}
                    </a>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-muted" dir="ltr">
                    {qr.slug}
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {formatDate(qr.createdAt)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onPreview(qr)}
                        title="عرض رمز QR"
                        aria-label={`عرض رمز QR لـ ${qr.label}`}
                        className="rounded-lg p-2 text-body transition-colors hover:bg-brand-subtle hover:text-brand-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                      >
                        <Eye aria-hidden className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(qr)}
                        title="تعديل"
                        aria-label={`تعديل ${qr.label}`}
                        className="rounded-lg p-2 text-body transition-colors hover:bg-brand-subtle hover:text-brand-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                      >
                        <Pencil aria-hidden className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(qr)}
                        disabled={isDeleting}
                        title="حذف"
                        aria-label={`حذف ${qr.label}`}
                        className="rounded-lg p-2 text-danger transition-colors hover:bg-danger/10 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger"
                      >
                        <Trash2 aria-hidden className="h-4 w-4" />
                      </button>
                    </div>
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
