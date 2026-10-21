import React from "react";

/* ── Floating badge that appears over the hero image ─────────── */
export function FloatingBadge({
  icon,
  label,
  className = "",
}: {
  icon: React.ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`absolute flex items-center gap-2 bg-white rounded-full pl-4 pr-2 py-2 shadow-lg shadow-cyan-900/10 border border-cyan-100 animate-float ${className}`}
    >
      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-cyan-50 text-cyan-600">
        {icon}
      </span>
      <span className="text-sm font-semibold text-slate-700 whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}

/* ── Book icon ───────────────────────────────────────────────── */
export function BookIcon() {
  return (
    <svg
      aria-hidden
      className="w-4 h-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z" />
      <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" />
    </svg>
  );
}

/* ── Mosque icon ─────────────────────────────────────────────── */
export function MosqueIcon() {
  return (
    <svg
      aria-hidden
      className="w-4 h-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3a5 5 0 0 0-5 5v1h10V8a5 5 0 0 0-5-5z" />
      <path d="M4 21V12h16v9M9 21v-4a3 3 0 0 1 6 0v4" />
    </svg>
  );
}
