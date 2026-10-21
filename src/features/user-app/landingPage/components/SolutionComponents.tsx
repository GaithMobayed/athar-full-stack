import React from "react";

/* ── Data type for a solution pillar card ───────────────────── */
export interface PillarItem {
  id: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}

/* ── Single pillar card ──────────────────────────────────────── */
export function PillarCard({ pillar }: { pillar: PillarItem }) {
  return (
    <div className="group relative">
      {/* offset frame appears on hover */}
      <div
        aria-hidden
        className="absolute inset-0 translate-x-0 translate-y-0 group-hover:translate-x-2 group-hover:translate-y-2 rounded-[28px] border-2 border-cyan-300/60 opacity-0 group-hover:opacity-100 transition-all duration-300"
      />
      <div className="relative h-full bg-[var(--color-athar-tint-pale)] group-hover:bg-white rounded-[28px] p-8 border border-cyan-100 group-hover:border-[var(--color-athar-primary)] shadow-lg shadow-cyan-900/5 group-hover:-translate-y-1 transition-all duration-300 flex flex-col items-start text-right">
        <div className="w-14 h-14 rounded-2xl bg-white group-hover:bg-[var(--color-athar-tint-light)] shadow-sm border border-cyan-100 flex items-center justify-center mb-6 transition-colors">
          <svg
            aria-hidden
            className="w-7 h-7 text-[var(--color-athar-primary)]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            {pillar.icon}
          </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-[var(--color-athar-primary)] transition-colors">
          {pillar.title}
        </h3>
        <p className="text-slate-600 text-[15px] leading-loose">{pillar.desc}</p>
      </div>
    </div>
  );
}

/* ── Goal banner at the bottom of the Solution section ──────── */
export function GoalBanner() {
  return (
    <div className="mt-14 max-w-4xl mx-auto relative">
      <div
        aria-hidden
        className="absolute -inset-4 rounded-[36px] bg-gradient-to-br from-cyan-200/50 to-sky-200/30 blur-2xl"
      />
      <div className="relative flex flex-col sm:flex-row items-center gap-4 sm:gap-5 bg-white/90 backdrop-blur-sm rounded-[28px] p-6 sm:p-8 border border-cyan-100 shadow-xl shadow-cyan-900/10 text-center sm:text-right">
        <span className="flex-shrink-0 w-12 h-12 rounded-full bg-cyan-50 text-[var(--color-athar-primary)] flex items-center justify-center">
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
            <path d="M9 18h6M10 22h4" />
            <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z" />
          </svg>
        </span>
        <p className="text-slate-800 text-base sm:text-lg font-medium leading-loose">
          <span className="font-bold text-[var(--color-athar-primary)]">هدفنا الأسمى:</span>{" "}
          تمكين المساجد والمؤسسات التعليمية من أدائها لرسالتها التربوية والتزكوية بأعلى كفاءة وجاذبية.
        </p>
      </div>
    </div>
  );
}
