import React from "react";

export interface BeneficiaryItem {
  title: string;
  desc: string;
  icon: React.ReactNode;
}

export function BeneficiaryCard({ item }: { item: BeneficiaryItem }) {
  return (
    <div className="group relative h-full">
      {/* Glow + lift: hover on large hover-capable screens, scroll-into-view on small screens */}
      <div
        aria-hidden
        className="absolute -inset-2 rounded-[20px] bg-brand-subtle/60 blur-2xl opacity-0 [@media(hover:hover)_and_(min-width:64rem)]:group-hover:opacity-100 max-lg:group-data-[in-view=true]/reveal:opacity-100 transition-opacity duration-300"
      />
      <div className="relative h-full bg-surface p-5 rounded-2xl border border-brand-border [@media(hover:hover)_and_(min-width:64rem)]:group-hover:border-brand max-lg:group-data-[in-view=true]/reveal:border-brand shadow-card [@media(hover:hover)_and_(min-width:64rem)]:group-hover:-translate-y-1 max-lg:group-data-[in-view=true]/reveal:-translate-y-1 [@media(hover:hover)_and_(min-width:64rem)]:group-hover:shadow-raised max-lg:group-data-[in-view=true]/reveal:shadow-raised transition-all duration-300 flex flex-col items-center text-center">
        <span className="w-12 h-12 mb-3 rounded-full bg-brand-surface text-brand [@media(hover:hover)_and_(min-width:64rem)]:group-hover:bg-brand-subtle [@media(hover:hover)_and_(min-width:64rem)]:group-hover:text-brand-strong max-lg:group-data-[in-view=true]/reveal:bg-brand-subtle max-lg:group-data-[in-view=true]/reveal:text-brand-strong flex items-center justify-center transition-colors">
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
        <h3 className="font-bold text-ink text-base">{item.title}</h3>
        <p className="text-sm text-body mt-1 leading-relaxed">{item.desc}</p>
      </div>
    </div>
  );
}
