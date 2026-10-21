import React from "react";

/* ── Data type for a beneficiary card ───────────────────────── */
export interface BeneficiaryItem {
  title: string;
  desc: string;
  icon: React.ReactNode;
}

/* ── Single beneficiary card ─────────────────────────────────── */
export function BeneficiaryCard({ item }: { item: BeneficiaryItem }) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-cyan-100 shadow-lg shadow-cyan-900/5 flex flex-col items-center text-center">
      <span className="w-12 h-12 mb-3 rounded-full bg-cyan-50 text-[var(--color-athar-primary)] flex items-center justify-center">
        <svg
          aria-hidden
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {item.icon}
        </svg>
      </span>
      <h3 className="font-bold text-slate-800 text-base">{item.title}</h3>
      <p className="text-sm text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
    </div>
  );
}
