import { Search } from "lucide-react";

interface BooksEmptyStateProps {
  hasBooks: boolean;
}

export default function BooksEmptyState({ hasBooks }: BooksEmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-surface px-5 py-16 text-center">
      <Search
        aria-hidden="true"
        className="mx-auto h-8 w-8 text-muted"
        strokeWidth={1.5}
      />
      <h2 className="mt-3 text-lg font-bold text-ink">لا توجد نتائج</h2>
      <p className="mt-1 text-sm text-body">
        {hasBooks
          ? "لم نعثر على كتاب بهذا الاسم. جرّب البحث بكلمات أخرى."
          : "لم تتم إضافة كتب إلى المكتبة بعد."}
      </p>
    </div>
  );
}
