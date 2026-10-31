"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Download, LogIn } from "lucide-react";
import Alert from "@@/components/ui/alert";
import { BookCover } from "@@/components/BookCard";
import { downloadBookPdf } from "@/lib/downloadBook";
import { getErrorMessage } from "@/lib/getErrorMessage";
import { useAuthStore } from "@/lib/store/authStore";
import { usePublicBook } from "./hooks/useBooks";

export default function BookDetailsPage({ bookId }: { bookId: string }) {
  const bookQuery = usePublicBook(bookId);
  const book = bookQuery.data;
  const status = useAuthStore((state) => state.status);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  async function handleDownload() {
    if (!book || isDownloading) return;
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

  return (
    <main className="min-h-screen bg-canvas px-4 py-10 sm:px-6 lg:py-14">
      <article className="mx-auto max-w-5xl">
        <Link
          href="/books"
          className="inline-flex items-center gap-2 rounded-lg text-sm font-medium text-brand-strong hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        >
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
          العودة إلى مكتبة الكتب
        </Link>

        {bookQuery.isPending ? (
          <p className="py-16 text-center text-sm text-muted" role="status">
            جارٍ تحميل بيانات الكتاب…
          </p>
        ) : bookQuery.isError ? (
          <Alert
            type="error"
            message={getErrorMessage(bookQuery.error)}
            className="mt-7"
          />
        ) : book ? (
          <section className="mt-7 grid gap-8 rounded-2xl border border-line bg-surface p-5 shadow-card sm:grid-cols-[220px_1fr] sm:p-8">
            <BookCover
              title={book.title}
              coverImage={book.coverUrl ?? undefined}
              className="mx-auto w-44 sm:w-full"
            />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-brand-strong">
                {book.category || "غير مصنف"}
              </p>
              <h1 className="mt-2 text-2xl font-extrabold leading-relaxed text-ink sm:text-3xl">
                {book.title}
              </h1>
              <p className="mt-2 text-base text-body">تأليف: {book.author}</p>
              {book.description && (
                <p className="mt-5 whitespace-pre-wrap text-sm leading-loose text-body">
                  {book.description}
                </p>
              )}

              <dl className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-muted">تاريخ الإضافة</dt>
                  <dd className="mt-1 text-sm font-medium text-ink">
                    {new Intl.DateTimeFormat("ar", {
                      dateStyle: "long",
                    }).format(new Date(book.createdAt))}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">حجم الملف</dt>
                  <dd className="mt-1 text-sm font-medium text-ink">
                    {(book.pdfSize / (1024 * 1024)).toLocaleString("ar", {
                      maximumFractionDigits: 1,
                    })}{" "}
                    م.ب
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">عدد التحميلات</dt>
                  <dd className="mt-1 text-sm font-medium text-ink">
                    {book.downloadCount.toLocaleString("ar")}
                  </dd>
                </div>
              </dl>

              {status === "authenticated" ? (
                <>
                  <button
                    type="button"
                    onClick={handleDownload}
                    disabled={isDownloading}
                    className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-base font-medium text-white shadow-sm transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Download aria-hidden="true" className="h-5 w-5" />
                    {isDownloading ? "جارٍ التحضير للتحميل…" : "تحميل الكتاب PDF"}
                  </button>
                  {downloadError && (
                    <Alert
                      type="error"
                      message={downloadError}
                      className="mt-3"
                    />
                  )}
                </>
              ) : status === "guest" ? (
                <Link
                  href="/login"
                  className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-base font-medium text-white shadow-sm transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                >
                  <LogIn aria-hidden="true" className="h-5 w-5" />
                  سجّل الدخول لتحميل الكتاب
                </Link>
              ) : null}
            </div>
          </section>
        ) : null}
      </article>
    </main>
  );
}
