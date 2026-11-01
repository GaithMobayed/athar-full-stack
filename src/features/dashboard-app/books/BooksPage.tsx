"use client";

import { useState } from "react";
import Alert from "@@/components/ui/alert";
import Button from "@@/components/ui/button";
import BooksEmptyState from "@@/components/books/BooksEmptyState";
import BooksGrid from "@@/components/books/BooksGrid";
import BookCardSkeleton from "@@/components/books/BookCardSkeleton";
import PageHeader from "@@/components/ui/pageHeader";
import type { Book, BookWriteInput } from "@@/lib/types/book";
import { getErrorMessage } from "@/lib/getErrorMessage";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import BookDetailsDialog from "./components/BookDetailsDialog";
import CreateBookDialog from "./components/CreateBookDialog";
import {
  useAdminBooks,
  useCreateBook,
  useDeleteBook,
  useUpdateBook,
} from "./hooks/useBooks";

export default function BooksPage() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 300);
  const booksQuery = useAdminBooks(debouncedSearch);
  const createBook = useCreateBook();
  const updateBook = useUpdateBook();
  const deleteBook = useDeleteBook();
  const [formBook, setFormBook] = useState<Book | null | undefined>(undefined);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [actionError, setActionError] = useState("");
  const books = booksQuery.data?.pages.flatMap((page) => page.items) ?? [];
  const totalBooks = booksQuery.data?.pages[0]?.pagination.total ?? 0;

  const handleSaveBook = async (values: BookWriteInput) => {
    if (formBook) {
      await updateBook.mutateAsync({ id: formBook.id, input: values });
    } else {
      await createBook.mutateAsync(values);
    }
    setFormBook(undefined);
  };

  const handleDeleteBook = async (book: Book) => {
    if (!window.confirm(`هل تريد حذف كتاب "${book.title}"؟`)) return;
    setActionError("");
    try {
      await deleteBook.mutateAsync(book.id);
      setSelectedBook(null);
    } catch (error) {
      setActionError(getErrorMessage(error));
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-7">
      <PageHeader
        title="مكتبة الكتب"
        description="استعرض الكتب وأدر ملفاتها ومعلوماتها."
        search={search}
        onSearchChange={setSearch}
        searchLabel="ابحث باسم الكتاب"
        searchPlaceholder="اكتب اسم الكتاب..."
        resultCount={totalBooks}
        actions={
          <Button
            type="button"
            size="md"
            onClick={() => setFormBook(null)}
            className="w-full sm:w-auto"
          >
            <span aria-hidden="true">+</span>
            إضافة كتاب جديد
          </Button>
        }
      />
      {actionError && <Alert type="error" message={actionError} />}
      {booksQuery.isError && (
        <Alert type="error" message={getErrorMessage(booksQuery.error)} />
      )}
      {booksQuery.isLoading ? (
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
              onSelectBook={setSelectedBook}
              hasMore={Boolean(booksQuery.hasNextPage)}
              isLoadingMore={booksQuery.isFetchingNextPage}
              onLoadMore={() => void booksQuery.fetchNextPage()}
            />
          ) : (
            <BooksEmptyState hasBooks={totalBooks > 0} />
          )}
        </>
      )}

      {formBook !== undefined && (
        <CreateBookDialog
          book={formBook ?? undefined}
          onClose={() => setFormBook(undefined)}
          onSave={handleSaveBook}
          isSaving={createBook.isPending || updateBook.isPending}
          key={formBook?.id ?? "new-book"}
        />
      )}

      {selectedBook && (
        <BookDetailsDialog
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
          onDelete={() => void handleDeleteBook(selectedBook)}
          isDeleting={deleteBook.isPending}
          deleteError={actionError}
          onEdit={() => {
            setSelectedBook(null);
            setFormBook(selectedBook);
          }}
        />
      )}
    </div>
  );
}
