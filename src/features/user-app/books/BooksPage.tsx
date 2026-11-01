"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import IslamicBackground from "@@/components/ui/IslamicBackground";
import PageHeader from "@@/components/ui/pageHeader";
import Alert from "@@/components/ui/alert";
import BooksEmptyState from "@@/components/books/BooksEmptyState";
import BooksGrid from "@@/components/books/BooksGrid";
import BookCardSkeleton from "@@/components/books/BookCardSkeleton";
import { getErrorMessage } from "@/lib/getErrorMessage";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import { usePublicBooks } from "./hooks/useBooks";

export default function BooksPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 300);
  const booksQuery = usePublicBooks(debouncedSearch);
  const books = booksQuery.data?.pages.flatMap((page) => page.items) ?? [];
  const totalBooks = booksQuery.data?.pages[0]?.pagination.total ?? 0;

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-brand-surface px-4 py-10 sm:px-6 lg:py-14">
      <IslamicBackground patternId="pattern-user-books" />
      <div className="relative z-10 mx-auto max-w-7xl space-y-7">
        <PageHeader
          title="تصفّح الكتب"
          description="اكتشف الكتب والمواد العلمية المتاحة للقراءة والتنزيل."
          search={search}
          onSearchChange={setSearch}
          searchLabel="ابحث باسم الكتاب أو المؤلف"
          searchPlaceholder="اكتب اسم الكتاب أو المؤلف..."
          resultCount={totalBooks}
        />

        {booksQuery.isError && (
          <Alert type="error" message={getErrorMessage(booksQuery.error)} />
        )}

        {booksQuery.isPending ? (
          <div
            role="status"
            aria-label="جارٍ تحميل الكتب"
            className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8"
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <BookCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <>
            {books.length > 0 ? (
              <BooksGrid
                books={books}
                onSelectBook={(book) => router.push(`/books/${encodeURIComponent(book.id)}`)}
                hasMore={Boolean(booksQuery.hasNextPage)}
                isLoadingMore={booksQuery.isFetchingNextPage}
                onLoadMore={() => void booksQuery.fetchNextPage()}
              />
            ) : (
              <BooksEmptyState hasBooks={totalBooks > 0} />
            )}
          </>
        )}
      </div>
    </main>
  );
}
