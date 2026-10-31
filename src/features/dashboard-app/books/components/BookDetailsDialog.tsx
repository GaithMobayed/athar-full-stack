"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Pencil, Trash2, X } from "lucide-react";
import Button from "@@/components/ui/button";
import Alert from "@@/components/ui/alert";
import { BookCover } from "@@/components/BookCard";
import { downloadBookPdf } from "@/lib/downloadBook";
import { getErrorMessage } from "@/lib/getErrorMessage";
import type { Book } from "@@/lib/types/book";

interface BookDetailsDialogProps {
  book: Book;
  onClose: () => void;
  onDelete: () => void;
  onEdit: () => void;
  isDeleting: boolean;
  deleteError: string;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toLocaleString("ar", {
      maximumFractionDigits: 1,
    })} ك.ب`;
  }
  return `${(bytes / (1024 * 1024)).toLocaleString("ar", {
    maximumFractionDigits: 1,
  })} م.ب`;
}

export default function BookDetailsDialog({
  book,
  onClose,
  onDelete,
  onEdit,
  isDeleting,
  deleteError,
}: BookDetailsDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  async function handleDownload() {
    if (isDownloading) return;
    setDownloadError(null);
    setIsDownloading(true);
    try {
      await downloadBookPdf(book.id, book.pdfFileName);
    } catch (error) {
      setDownloadError(getErrorMessage(error));
    } finally {
      setIsDownloading(false);
    }
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  const details = [
    { label: "المؤلف", value: book.author },
    { label: "التصنيف", value: book.category || "غير مصنف" },
    {
      label: "تاريخ الإضافة",
      value: new Intl.DateTimeFormat("ar", { dateStyle: "long" }).format(
        new Date(book.createdAt),
      ),
    },
    {
      label: "حجم الملف",
      value: book.pdfSize ? formatFileSize(book.pdfSize) : "غير متاح",
    },
    { label: "ملف الكتاب", value: book.pdfFileName || "غير مرفق" },
    {
      label: "عدد التحميلات",
      value: (book.downloadCount ?? 0).toLocaleString("ar"),
    },
  ];
  const coverImage = book.coverUrl ?? undefined;
  const handleDialogClose = () => {
    if (!dialogRef.current?.open) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="book-details-title"
      onClose={handleDialogClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-2xl border border-line bg-surface p-0 text-ink shadow-raised backdrop:bg-ink/50"
    >
      <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-7">
        <div>
          <p className="text-xs font-semibold text-brand-strong">تفاصيل الكتاب</p>
          <h2 id="book-details-title" className="mt-1 text-xl font-bold text-ink">
            {book.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق"
          className="rounded-lg p-2 text-muted transition-colors hover:bg-canvas hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:opacity-50"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>

      <div className="grid gap-6 p-5 sm:grid-cols-[180px_1fr] sm:p-7">
        <BookCover
          title={book.title}
          coverImage={coverImage}
          className="mx-auto w-36 sm:w-full"
        />

        <div className="min-w-0">
          <h3 className="text-lg font-bold text-ink">{book.title}</h3>
          {book.description && (
            <p className="mt-3 whitespace-pre-wrap text-sm leading-loose text-body">
              {book.description}
            </p>
          )}

          <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-line pt-5 sm:grid-cols-2">
            {details.map((detail) => (
              <div key={detail.label} className="min-w-0">
                <dt className="text-xs text-muted">{detail.label}</dt>
                <dd className="mt-1 break-words text-sm font-medium text-ink">
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>

          {book.pdfUrl ? (
            <div className="mt-6">
              <button
                type="button"
                onClick={handleDownload}
                disabled={isDownloading}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-2.5 text-base font-medium text-white shadow-sm transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Download aria-hidden="true" className="h-4 w-4" />
                {isDownloading ? "جارٍ التحضير للتحميل…" : "تحميل ملف الكتاب"}
              </button>
              {downloadError && (
                <Alert type="error" message={downloadError} className="mt-3" />
              )}
            </div>
          ) : (
            <p className="mt-6 text-sm text-muted">
              ملف التنزيل غير متاح للبيانات التجريبية.
            </p>
          )}
        </div>
      </div>

      {deleteError && (
        <div className="px-5 sm:px-7">
          <Alert type="error" message={deleteError} />
        </div>
      )}

      <div className="flex flex-col-reverse gap-3 border-t border-line px-5 py-4 sm:flex-row sm:justify-between sm:px-7">
        <Button
          type="button"
          variant="danger"
          size="sm"
          onClick={onDelete}
          loading={isDeleting}
        >
          <Trash2 aria-hidden="true" className="h-4 w-4" />
          حذف الكتاب
        </Button>
        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClose}
          >
            إغلاق
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={onEdit}
          >
            <Pencil aria-hidden="true" className="h-4 w-4" />
            تعديل
          </Button>
        </div>
      </div>
    </dialog>
  );
}
