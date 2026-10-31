"use client";

import BookCard from "@@/components/BookCard";
import type { Book } from "@@/lib/types/book";

interface BooksGridProps {
  books: Book[];
  onSelectBook: (book: Book) => void;
}

export default function BooksGrid({ books, onSelectBook }: BooksGridProps) {
  return (
    <section aria-label="قائمة الكتب">
      <div className="flex flex-wrap gap-4">
        {books.map((book) => (
          <div
            key={book.id}
            className="w-[calc((100%-1rem)/2)] sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)] xl:w-[calc((100%-4rem)/5)]"
          >
            <BookCard
              title={book.title}
              author={book.author}
              coverImage={book.coverUrl ?? undefined}
              downloadCount={book.downloadCount}
              onClick={() => onSelectBook(book)}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
