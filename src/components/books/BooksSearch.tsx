import Input from "@@/components/ui/input";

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
      className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 shadow-card sm:flex-row sm:items-end"
    >
      <div className="w-full sm:max-w-md">
        <Input
          id="book-search"
          type="search"
          label={label}
          placeholder="اكتب اسم الكتاب أو المؤلف..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>
      <p className="pb-2 text-sm text-muted" aria-live="polite">
        {count.toLocaleString("ar")} {count === 1 ? "كتاب" : "كتب"}
      </p>
    </section>
  );
}
