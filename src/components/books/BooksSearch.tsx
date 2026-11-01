"use client";

import { Search } from "lucide-react";

interface BooksSearchProps {
  count: number;
  search: string;
  onSearchChange: (value: string) => void;
  label?: string;
}

export default function BooksSearch({
  count,
  search,
  onSearchChange,
  label = "ابحث باسم الكتاب أو المؤلف",
}: BooksSearchProps) {
  return (
    <section
      aria-label="البحث في الكتب"
      className="flex items-center gap-3"
    >
      <div className="min-w-0 flex-1">
        <label
          htmlFor="book-search"
          className="sr-only"
        >
          {label}
        </label>
        <div className="relative">
          <Search
            aria-hidden="true"
            strokeWidth={1.75}
            className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted"
          />
          <input
            id="book-search"
            type="search"
            placeholder="اكتب اسم الكتاب أو المؤلف..."
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            className="h-10 w-full rounded-lg border border-line bg-surface py-2 pr-9 pl-3 text-sm text-ink placeholder:text-muted outline-none transition-colors duration-150 focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </div>
      </div>
      <span
        className="shrink-0 text-xs text-muted"
        aria-live="polite"
      >
        {count.toLocaleString("ar")} {count === 1 ? "كتاب" : "كتب"}
      </span>
    </section>
  );
}
