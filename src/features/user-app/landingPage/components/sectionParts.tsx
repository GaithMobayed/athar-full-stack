import React from "react";
import IslamicPattern from "@@/components/ui/IslamicPattern";

export { default as IslamicPattern } from "@@/components/ui/IslamicPattern";


export function Underline() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 12"
      preserveAspectRatio="none"
      className="absolute right-0 -bottom-2 w-full h-3 text-brand"
    >
      <path
        d="M2 8 Q 50 0, 100 6 T 198 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block text-brand">
      {children}
      <Underline />
    </span>
  );
}

export function SectionHeader({
  badge,
  title,
  desc,
  className = "max-w-3xl",
}: {
  badge: string;
  title: React.ReactNode;
  desc?: string;
  className?: string;
}) {
  return (
    <div className={`text-center mx-auto mb-14 ${className}`}>
      <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 text-sm font-semibold text-brand-strong bg-surface/80 backdrop-blur-sm border border-brand-border rounded-full shadow-sm">
        <span className="w-1.5 h-1.5 rounded-full bg-brand" />
        {badge}
      </span>
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-ink leading-[1.5]">
        {title}
      </h2>
      {desc && (
        <p className="mt-5 text-body text-base sm:text-lg leading-loose">
          {desc}
        </p>
      )}
    </div>
  );
}

/* ── Background glows ─────────────────────────────────────────── */
export function Glows() {
  return (
    <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute -top-24 -right-24 w-[380px] h-[380px] rounded-full bg-brand-subtle/60 blur-3xl" />
      <div className="absolute -bottom-32 -left-10 w-[340px] h-[340px] rounded-full bg-brand-subtle/40 blur-3xl" />
    </div>
  );
}

/* Pattern that fades out toward the center (no hard edge) */
export function FadedPattern({
  id,
  side = "right",
}: {
  id: string;
  side?: "right" | "left";
}) {
  const mask =
    side === "right"
      ? "[mask-image:linear-gradient(to_left,black_30%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_left,black_30%,transparent_100%)]"
      : "[mask-image:linear-gradient(to_right,black_30%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_right,black_30%,transparent_100%)]";
  const pos = side === "right" ? "right-0" : "left-0";

  return (
    <div aria-hidden className={`absolute inset-y-0 ${pos} w-full lg:w-[55%] pointer-events-none ${mask}`}>
      <IslamicPattern id={id} />
    </div>
  );
}

/* ── Arrow icon (points left in RTL = "forward") ─────────────── */
export function ArrowLeft({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  );
}
