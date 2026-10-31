"use client";

import { useState } from "react";
import Alert from "@@/components/ui/alert";
import BooksEmptyState from "@@/components/books/BooksEmptyState";
import BooksGrid from "@@/components/books/BooksGrid";
import BooksSearch from "@@/components/books/BooksSearch";
import type { Book, BookWriteInput } from "@@/lib/types/book";
import { getErrorMessage } from "@/lib/getErrorMessage";
import BooksPageHeader from "./components/BooksPageHeader";
import BookDetailsDialog from "./components/BookDetailsDialog";
import CreateBookDialog from "./components/CreateBookDialog";
import {
  useAdminBooks,
  useCreateBook,
  useDeleteBook,
  useUpdateBook,
} from "./hooks/useBooks";

export default function BooksPage() {
  const booksQuery = useAdminBooks();
  const createBook = useCreateBook();
  const updateBook = useUpdateBook();
  const deleteBook = useDeleteBook();
  const [search, setSearch] = useState("");
  const [formBook, setFormBook] = useState<Book | null | undefined>(undefined);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [actionError, setActionError] = useState("");
  const books = booksQuery.data ?? [];
  const filteredBooks = books.filter((book) =>
    book.title
      .toLocaleLowerCase("ar")
      .includes(search.trim().toLocaleLowerCase("ar")),
  );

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
      <BooksPageHeader onAddBook={() => setFormBook(null)} />
      {actionError && <Alert type="error" message={actionError} />}
      {booksQuery.isError && (
        <Alert type="error" message={getErrorMessage(booksQuery.error)} />
      )}
      {booksQuery.isLoading ? (
        <p className="py-12 text-center text-sm text-muted" role="status">
          جارٍ تحميل الكتب…
        </p>
      ) : (
        <>
          <BooksSearch
            count={filteredBooks.length}
            search={search}
            onSearchChange={setSearch}
            label="ابحث باسم الكتاب"
          />

          {filteredBooks.length > 0 ? (
            <BooksGrid books={filteredBooks} onSelectBook={setSelectedBook} />
          ) : (
            <BooksEmptyState hasBooks={books.length > 0} />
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
