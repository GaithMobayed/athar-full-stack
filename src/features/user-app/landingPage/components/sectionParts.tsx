import React from "react";

/* Shared building blocks. Same visual language as the new Hero:
   soft glows, faded pattern, hand-drawn underline, offset frame. */

/* ── Hand-drawn underline (same as Hero) ─────────────────────── */
export function Underline() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 12"
      preserveAspectRatio="none"
      className="absolute right-0 -bottom-2 w-full h-3 text-cyan-400"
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

/* Highlighted word inside a heading */
export function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block text-[var(--color-athar-primary)]">
      {children}
      <Underline />
    </span>
  );
}

/* ── Section header: badge + h2 + optional paragraph ─────────── */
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
      <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 text-sm font-semibold text-[var(--color-athar-primary)] bg-white/80 backdrop-blur-sm border border-cyan-100 rounded-full shadow-sm">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
        {badge}
      </span>
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-800 leading-[1.5]">
        {title}
      </h2>
      {desc && (
        <p className="mt-5 text-slate-600 text-base sm:text-lg leading-loose">
          {desc}
        </p>
      )}
    </div>
  );
}

/* ── Background glows (same idea as Hero) ────────────────────── */
export function Glows() {
  return (
    <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute -top-24 -right-24 w-[380px] h-[380px] rounded-full bg-cyan-200/40 blur-3xl" />
      <div className="absolute -bottom-32 -left-10 w-[340px] h-[340px] rounded-full bg-sky-200/40 blur-3xl" />
    </div>
  );
}

/* ── Islamic pattern. Give each use a unique `id`. ───────────── */
export function IslamicPattern({
  id,
  stroke = "#0891b2",
  className = "opacity-[0.09]",
}: {
  id: string;
  stroke?: string;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      className={`w-full h-full pointer-events-none select-none ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      height="100%"
    >
      <defs>
        <pattern id={id} x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
          <g stroke={stroke} strokeWidth="1.2" fill="none">
            <rect x="0" y="0" width="80" height="80" />
            <path d="M 40 0 L 80 40 L 40 80 L 0 40 Z" />
            <path d="M 20 0 L 80 60 M 60 0 L 0 60 M 80 20 L 20 80 M 0 20 L 60 80" />
            <polygon points="40,10 50,30 70,40 50,50 40,70 30,50 10,40 30,30" />
            <circle cx="40" cy="40" r="8" />
            <circle cx="0" cy="0" r="6" />
            <circle cx="80" cy="0" r="6" />
            <circle cx="0" cy="80" r="6" />
            <circle cx="80" cy="80" r="6" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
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
