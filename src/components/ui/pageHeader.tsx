"use client";

import type { ReactNode } from "react";
import { Search } from "lucide-react";

interface PageHeaderProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  search: string;
  onSearchChange: (value: string) => void;
  searchLabel: string;
  searchPlaceholder: string;
  resultCount?: number;
  actions?: ReactNode;
}

export default function PageHeader({
  title,
  description,
  icon,
  search,
  onSearchChange,
  searchLabel,
  searchPlaceholder,
  resultCount,
  actions,
}: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <div className="flex items-center gap-3">
          {icon}
          <h1 className="text-2xl font-extrabold text-ink sm:text-3xl">
            {title}
          </h1>
        </div>
        {description && (
          <p className="mt-2 text-sm leading-relaxed text-body">{description}</p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex min-w-0 items-center gap-3 sm:w-72 lg:w-80">
          <div className="relative  flex-1">
            <label htmlFor="page-search" className="sr-only">
              {searchLabel}
            </label>
            <Search
              aria-hidden="true"
              strokeWidth={1.75}
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted"
            />
            <input
              id="page-search"
              type="search"
              placeholder={searchPlaceholder}
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              className="h-10 w-full rounded-lg border border-line bg-surface py-2 pr-9 pl-3 text-sm text-ink placeholder:text-muted outline-none transition-colors duration-150 focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
          </div>
          {resultCount !== undefined && (
            <span className="shrink-0 text-xs text-muted" aria-live="polite">
              {resultCount.toLocaleString("ar")} نتيجة
            </span>
          )}
        </div>
        {actions}
      </div>
    </header>
  );
}
