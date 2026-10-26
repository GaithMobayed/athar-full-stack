"use client";

import { useState } from "react";
import { isAxiosError } from "axios";
import { useRouter } from "next/navigation";
import Alert from "@@/components/ui/alert";
import BooksEmptyState from "@@/components/books/BooksEmptyState";
import BooksGrid from "@@/components/books/BooksGrid";
import BooksSearch from "@@/components/books/BooksSearch";
import { usePublicBooks } from "./hooks/useBooks";

function getErrorMessage(error: unknown): string {
  if (isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message ?? "تعذر تحميل الكتب. حاول مرة أخرى.";
  }
  return error instanceof Error ? error.message : "حدث خطأ غير متوقع.";
}

export default function BooksPage() {
  const router = useRouter();
  const booksQuery = usePublicBooks();
  const [search, setSearch] = useState("");
  const books = booksQuery.data ?? [];
  const searchValue = search.trim().toLocaleLowerCase("ar");
  const filteredBooks = books.filter((book) =>
    [book.title, book.author, book.category].some((value) =>
      value.toLocaleLowerCase("ar").includes(searchValue),
    ),
  );

  return (
    <main className="min-h-screen bg-canvas px-4 py-10 sm:px-6 lg:py-14">
      <div className="mx-auto max-w-7xl space-y-7">
        <header>
          <p className="text-sm font-semibold text-brand-strong">مكتبة أثَر</p>
          <h1 className="mt-2 text-3xl font-extrabold text-ink">
            تصفّح الكتب
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-body">
            اكتشف الكتب والمواد العلمية المتاحة للقراءة والتنزيل.
          </p>
        </header>

        {booksQuery.isError && (
          <Alert type="error" message={getErrorMessage(booksQuery.error)} />
        )}

        {booksQuery.isPending ? (
          <p className="py-12 text-center text-sm text-muted" role="status">
            جارٍ تحميل الكتب…
          </p>
        ) : (
          <>
            <BooksSearch
              count={filteredBooks.length}
              search={search}
              onSearchChange={setSearch}
            />
            {filteredBooks.length > 0 ? (
              <BooksGrid
                books={filteredBooks}
                onSelectBook={(book) => router.push(`/books/${encodeURIComponent(book.id)}`)}
              />
            ) : (
              <BooksEmptyState hasBooks={books.length > 0} />
            )}
          </>
        )}
      </div>
    </main>
  );
}
