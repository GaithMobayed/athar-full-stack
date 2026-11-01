"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationControlsProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  label: string;
}

export default function PaginationControls({
  page,
  pageCount,
  onPageChange,
  label,
}: PaginationControlsProps) {
  if (pageCount <= 1) return null;

  return (
    <nav
      aria-label={`صفحات ${label}`}
      className="flex items-center justify-center gap-3 pt-2"
    >
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        aria-label="الصفحة السابقة"
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors hover:bg-brand-subtle disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronRight aria-hidden="true" className="h-4 w-4" />
      </button>
      <span className="text-sm text-muted" aria-live="polite">
        {page.toLocaleString("ar")} / {pageCount.toLocaleString("ar")}
      </span>
      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page === pageCount}
        aria-label="الصفحة التالية"
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors hover:bg-brand-subtle disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft aria-hidden="true" className="h-4 w-4" />
      </button>
    </nav>
  );
}
