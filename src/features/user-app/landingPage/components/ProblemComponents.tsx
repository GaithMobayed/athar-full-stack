import React from "react";
import { IslamicPattern } from "./sectionParts";

export interface ProblemItem {
  id: string;
  title: string;
  desc: string;
  iconColor: string;
  iconBg: string;
  border: string;
  glow: string;
  icon: React.ReactNode;
}

export function ProblemCard({ item }: { item: ProblemItem }) {
  return (
    <div className="group relative">
      <div
        aria-hidden
        className={`absolute -inset-3 rounded-[32px] ${item.glow} blur-2xl opacity-0 [@media(hover:hover)_and_(min-width:64rem)]:group-hover:opacity-100 max-lg:group-data-[in-view=true]/reveal:opacity-100 transition-opacity duration-300`}
      />
      <div
        className={`relative h-full bg-white/90 backdrop-blur-sm rounded-[28px] p-7 border ${item.border} shadow-lg shadow-cyan-900/5 [@media(hover:hover)_and_(min-width:64rem)]:group-hover:shadow-xl [@media(hover:hover)_and_(min-width:64rem)]:group-hover:-translate-y-1 max-lg:group-data-[in-view=true]/reveal:shadow-xl max-lg:group-data-[in-view=true]/reveal:-translate-y-1 transition-all duration-300 text-right`}
      >
        <div className={`w-14 h-14 rounded-2xl ${item.iconBg} flex items-center justify-center mb-5`}>
          <svg
            aria-hidden
            className={`w-7 h-7 ${item.iconColor}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            {item.icon}
          </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-3">{item.title}</h3>
        <p className="text-slate-600 text-[15px] leading-loose">{item.desc}</p>
      </div>
    </div>
  );
}

/* ── Impact banner at the bottom of the Problem section ─────── */
export function ImpactBanner() {
  return (
    <div className="relative max-w-5xl mx-auto">
      <div
        aria-hidden
        className="absolute inset-0 -translate-x-3 translate-y-3 rounded-[28px] border-2 border-cyan-300/60"
      />
      <div className="relative rounded-[28px] bg-gradient-to-l from-[var(--color-athar-primary)] to-[var(--color-athar-hover)] text-white p-7 sm:p-10 shadow-2xl shadow-cyan-900/20 overflow-hidden">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <IslamicPattern id="pattern-impact" stroke="#ffffff" className="opacity-[0.12]" />
        </div>
        <div
          aria-hidden
          className="absolute -left-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none"
        />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-right">
          <div className="flex items-center gap-3 shrink-0">
            <span className="w-11 h-11 rounded-full bg-white/20 border border-white/30 flex items-center justify-center">
              <svg
                aria-hidden
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </span>
            <h4 className="text-lg sm:text-xl font-bold">النتيجة والأثر السلبي:</h4>
          </div>

          <p className="text-white/95 text-base sm:text-lg font-medium leading-loose max-w-2xl">
            مما يؤدي إلى{" "}
            <span className="underline decoration-amber-300 decoration-2 underline-offset-8 font-bold text-amber-200">
              فتور همة الطالب
            </span>{" "}
            و{" "}
            <span className="underline decoration-amber-300 decoration-2 underline-offset-8 font-bold text-amber-200">
              ضعف اهتمامه بالمنهج التعليمي
            </span>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
