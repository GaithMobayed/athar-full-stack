import Image from "next/image";
import { BookOpen, Download } from "lucide-react";

interface BookCoverProps {
  title: string;
  coverImage?: string;
  className?: string;
}

interface BookCardProps extends BookCoverProps {
  author: string;
  downloadCount?: number;
  onClick: () => void;
}

export function BookCover({
  title,
  coverImage,
  className = "",
}: BookCoverProps) {
  return (
    <div
      className={[
        "relative flex aspect-[3/4] items-center justify-center overflow-hidden rounded-lg border border-line",
        coverImage ? "bg-canvas" : "bg-brand-surface",
        className,
      ].join(" ")}
    >
      {coverImage ? (
        <Image
          src={coverImage}
          alt={`غلاف كتاب ${title}`}
          fill
          unoptimized
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 220px"
          className="object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-5 py-6 text-center">
          <BookOpen
            aria-hidden="true"
            className="h-8 w-8 text-brand"
            strokeWidth={1.5}
          />
          <span className="line-clamp-3 text-base font-bold leading-relaxed text-brand-strong">
            {title}
          </span>
          <span className="text-xs font-medium text-muted">أثَر</span>
        </div>
      )}
    </div>
  );
}

export default function BookCard({
  title,
  author,
  coverImage,
  downloadCount,
  onClick,
}: BookCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`عرض تفاصيل كتاب ${title}`}
      className={[
        "group flex h-full w-full flex-col rounded-xl border border-line bg-surface p-3 text-right shadow-card",
        "transition-colors duration-150 hover:border-brand-border",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2",
      ].join(" ")}
    >
      <BookCover
        title={title}
        coverImage={coverImage}
        className="w-full"
      />
      <span className="mt-3 line-clamp-2 min-h-12 text-base font-bold leading-relaxed text-ink">
        {title}
      </span>
      <span className="mt-1 line-clamp-1 text-sm text-muted">{author}</span>
      {typeof downloadCount === "number" && (
        <span className="mt-2 inline-flex items-center gap-1 text-xs text-muted">
          <Download aria-hidden="true" className="h-3 w-3" />
          {downloadCount.toLocaleString("ar")}
        </span>
      )}
      <span className="mt-3 text-sm font-medium text-brand-strong group-hover:text-brand">
        عرض التفاصيل
      </span>
    </button>
  );
}
