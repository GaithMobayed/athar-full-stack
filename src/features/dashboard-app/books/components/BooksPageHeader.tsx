"use client";

import Button from "@@/components/ui/button";

interface BooksPageHeaderProps {
  onAddBook: () => void;
}

export default function BooksPageHeader({
  onAddBook,
}: BooksPageHeaderProps) {
  return (
    <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-extrabold text-ink sm:text-3xl">
          مكتبة الكتب
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-body">
          استعرض الكتب وأدر ملفاتها ومعلوماتها.
        </p>
        <p className="mt-1 text-xs text-muted">
          بيانات تجريبية للعرض فقط؛ لا يتم حفظ التغييرات بعد مغادرة الصفحة.
        </p>
      </div>
      <Button
        type="button"
        size="md"
        onClick={onAddBook}
        className="w-full sm:w-auto"
      >
        <span aria-hidden="true">+</span>
        إضافة كتاب جديد
      </Button>
    </header>
  );
}
