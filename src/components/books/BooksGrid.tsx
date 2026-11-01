"use client";

import { motion } from "motion/react";
import BookCard from "@@/components/BookCard";
import { staggerContainer, staggerItem } from "@/lib/motion/variants";
import type { Book } from "@@/lib/types/book";

interface BooksGridProps {
  books: Book[];
  onSelectBook: (book: Book) => void;
  hasMore: boolean;
  isLoadingMore: boolean;
  onLoadMore: () => void;
}

export default function BooksGrid({
  books,
  onSelectBook,
  hasMore,
  isLoadingMore,
  onLoadMore,
}: BooksGridProps) {
  return (
    <section aria-label="قائمة الكتب">
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8"
      >
        {books.map((book) => (
          <motion.div key={book.id} variants={staggerItem} className="h-full">
            <BookCard
              title={book.title}
              author={book.author}
              coverImage={book.coverUrl ?? undefined}
              downloadCount={book.downloadCount}
              onClick={() => onSelectBook(book)}
            />
          </motion.div>
        ))}
      </motion.div>
      {hasMore && (
        <motion.div
          key={books.length}
          onViewportEnter={() => {
            if (!isLoadingMore) onLoadMore();
          }}
          viewport={{ margin: "0px 0px 200px 0px" }}
          role={isLoadingMore ? "status" : undefined}
          aria-label={isLoadingMore ? "جارٍ تحميل المزيد من الكتب" : undefined}
          className="flex h-12 items-center justify-center text-sm text-muted"
        >
          {isLoadingMore ? "جارٍ تحميل المزيد من الكتب…" : null}
        </motion.div>
      )}
    </section>
  );
}
