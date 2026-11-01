"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Download, LogIn } from "lucide-react";
import { motion } from "motion/react";
import Alert from "@@/components/ui/alert";
import Button from "@@/components/ui/button";
import Skeleton from "@@/components/ui/skeleton";
import { BookCover } from "@@/components/BookCard";
import { downloadBookPdf } from "@/lib/downloadBook";
import { getErrorMessage } from "@/lib/getErrorMessage";
import { useAuthStore } from "@/lib/store/authStore";
import { fadeUp } from "@/lib/motion/variants";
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
          <div
            role="status"
            aria-label="جارٍ تحميل بيانات الكتاب"
            className="mt-7 grid gap-8 rounded-2xl border border-line bg-surface p-5 shadow-card sm:grid-cols-[220px_1fr] sm:p-8"
          >
            <Skeleton className="mx-auto aspect-[3/4] w-44 rounded-xl sm:w-full" />
            <div className="space-y-4">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-5 w-1/3" />
              <Skeleton className="h-20 w-full" />
              <div className="grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
              <Skeleton className="h-12 w-40 rounded-xl" />
            </div>
          </div>
        ) : bookQuery.isError ? (
          <Alert
            type="error"
            message={getErrorMessage(bookQuery.error)}
            className="mt-7"
          />
        ) : book ? (
          <motion.section
            variants={fadeUp}
            initial="initial"
            animate="animate"
            className="mt-7 grid gap-8 rounded-2xl border border-line bg-surface p-5 shadow-card sm:grid-cols-[220px_1fr] sm:p-8"
          >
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
                  <Button
                    type="button"
                    variant="primary"
                    size="md"
                    onClick={handleDownload}
                    loading={isDownloading}
                    className="mt-7"
                  >
                    {!isDownloading && (
                      <Download aria-hidden="true" className="h-5 w-5" />
                    )}
                    {isDownloading
                      ? "جارٍ التحضير للتحميل…"
                      : "تحميل الكتاب PDF"}
                  </Button>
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
                  className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-2.5 text-base font-medium text-white shadow-sm transition-all duration-200 hover:bg-brand-hover hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                >
                  <LogIn aria-hidden="true" className="h-5 w-5" />
                  سجّل الدخول لتحميل الكتاب
                </Link>
              ) : null}
            </div>
          </motion.section>
        ) : null}
      </article>
    </main>
  );
}
