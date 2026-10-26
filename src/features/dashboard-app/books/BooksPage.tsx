"use client";

import { useEffect, useRef, useState } from "react";
import BooksEmptyState from "./components/BooksEmptyState";
import BooksGrid from "./components/BooksGrid";
import BooksPageHeader from "./components/BooksPageHeader";
import BooksSearch from "./components/BooksSearch";
import BookDetailsDialog from "./components/BookDetailsDialog";
import CreateBookDialog, {
  type BookSaveValues,
} from "./components/CreateBookDialog";
import { mockBooks, type Book } from "./bookData";

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>(mockBooks);
  const [search, setSearch] = useState("");
  const [formBook, setFormBook] = useState<Book | null | undefined>(undefined);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const booksRef = useRef(books);

  useEffect(() => {
    booksRef.current = books;
  }, [books]);

  useEffect(
    () => () => {
      for (const book of booksRef.current) {
        if (book.coverUrl) URL.revokeObjectURL(book.coverUrl);
        if (book.pdfUrl) URL.revokeObjectURL(book.pdfUrl);
      }
    },
    [],
  );

  const filteredBooks = books.filter((book) =>
    book.title
      .toLocaleLowerCase("ar")
      .includes(search.trim().toLocaleLowerCase("ar")),
  );

  const handleSaveBook = (values: BookSaveValues) => {
    const updatedBook: Book = {
      id: formBook?.id ?? crypto.randomUUID(),
      title: values.title,
      description: values.description,
      author: values.author,
      category: values.category || "غير مصنف",
      coverFileName: values.coverFile?.name ?? formBook?.coverFileName ?? "",
      pdfFileName: values.pdfFile?.name ?? formBook?.pdfFileName ?? "",
      pdfSize: values.pdfFile?.size ?? formBook?.pdfSize ?? 0,
      createdAt: formBook?.createdAt ?? new Date().toISOString(),
      coverUrl: values.coverFile
        ? URL.createObjectURL(values.coverFile)
        : formBook?.coverUrl,
      pdfUrl: values.pdfFile
        ? URL.createObjectURL(values.pdfFile)
        : formBook?.pdfUrl,
    };

    if (formBook) {
      if (values.coverFile && formBook.coverUrl) {
        URL.revokeObjectURL(formBook.coverUrl);
      }
      if (values.pdfFile && formBook.pdfUrl) {
        URL.revokeObjectURL(formBook.pdfUrl);
      }
    }
    setBooks((current) =>
      formBook
        ? current.map((book) => (book.id === formBook.id ? updatedBook : book))
        : [updatedBook, ...current],
    );
    setFormBook(undefined);
  };

  const handleDeleteBook = (book: Book) => {
    const confirmed = window.confirm(`هل تريد حذف كتاب "${book.title}"؟`);
    if (!confirmed) return;

    if (book.coverUrl) URL.revokeObjectURL(book.coverUrl);
    if (book.pdfUrl) URL.revokeObjectURL(book.pdfUrl);
    setBooks((current) => current.filter((item) => item.id !== book.id));
    setSelectedBook(null);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-7">
      <BooksPageHeader onAddBook={() => setFormBook(null)} />
      <BooksSearch
        count={filteredBooks.length}
        search={search}
        onSearchChange={setSearch}
      />

      {filteredBooks.length > 0 ? (
        <BooksGrid books={filteredBooks} onSelectBook={setSelectedBook} />
      ) : (
        <BooksEmptyState hasBooks={books.length > 0} />
      )}

      {formBook !== undefined && (
        <CreateBookDialog
          book={formBook ?? undefined}
          onClose={() => setFormBook(undefined)}
          onSave={handleSaveBook}
          key={formBook?.id ?? "new-book"}
        />
      )}

      {selectedBook && (
        <BookDetailsDialog
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
          onDelete={() => handleDeleteBook(selectedBook)}
          onEdit={() => {
            setSelectedBook(null);
            setFormBook(selectedBook);
          }}
        />
      )}
    </div>
  );
}
