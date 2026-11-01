"use client";

import Image from "next/image";
import { ArrowLeft, BookOpen, Download } from "lucide-react";
import { motion } from "motion/react";
import { cardHover } from "@/lib/motion/variants";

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
    <span
      className={[
        "relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-lg border border-line",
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
        <span className="flex h-full w-full flex-col items-center justify-center gap-3 px-3 py-4 text-center">
          <BookOpen
            aria-hidden="true"
            className="h-7 w-7 text-brand"
            strokeWidth={1.5}
          />
          <span className="line-clamp-3 text-sm font-bold leading-relaxed text-brand-strong">
            {title}
          </span>
          <span className="text-xs font-medium text-muted">أثَر</span>
        </span>
      )}
    </span>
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
    <motion.article
      {...cardHover}
      className={[
        "group flex h-full w-full flex-col rounded-xl border border-line bg-surface p-1.5 text-right shadow-card",
        "transition-all duration-200 [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-brand-border [@media(hover:hover)]:hover:shadow-raised",
      ].join(" ")}
    >
      <button
        type="button"
        onClick={onClick}
        aria-label={`عرض تفاصيل كتاب ${title}`}
        className="w-full rounded-lg text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
      >
        <BookCover title={title} coverImage={coverImage} className="w-full" />
        <span className="mt-2 block min-h-9 line-clamp-2 text-sm font-bold leading-snug text-ink">
          {title}
        </span>
        <span className="mt-0.5 block line-clamp-1 text-[11px] text-muted">
          {author}
        </span>
      </button>
      <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-2">
        <button
          type="button"
          onClick={onClick}
          aria-label={`عرض تفاصيل كتاب ${title}`}
          className="inline-flex items-center gap-1 rounded-lg bg-brand-subtle px-2 py-1 text-xs font-semibold text-brand-strong transition-colors hover:bg-brand-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        >
          التفاصيل
          <ArrowLeft aria-hidden="true" className="h-3 w-3" />
        </button>
        {typeof downloadCount === "number" && (
          <span className="inline-flex items-center gap-1 text-[10px] text-muted">
            <Download aria-hidden="true" className="h-3 w-3" />
            {downloadCount.toLocaleString("ar")}
          </span>
        )}
      </div>
    </motion.article>
  );
}
