import React from "react";

export interface PillarItem {
  id: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}

export function PillarCard({ pillar }: { pillar: PillarItem }) {
  return (
    <div className="group relative">
      <div
        aria-hidden
        className="absolute inset-0 translate-x-0 translate-y-0 [@media(hover:hover)_and_(min-width:64rem)]:group-hover:translate-x-2 [@media(hover:hover)_and_(min-width:64rem)]:group-hover:translate-y-2 max-lg:group-data-[in-view=true]/reveal:translate-x-2 max-lg:group-data-[in-view=true]/reveal:translate-y-2 rounded-[28px] border-2 border-brand-border opacity-0 [@media(hover:hover)_and_(min-width:64rem)]:group-hover:opacity-100 max-lg:group-data-[in-view=true]/reveal:opacity-100 transition-all duration-300"
      />
      <div className="relative h-full bg-brand-surface [@media(hover:hover)_and_(min-width:64rem)]:group-hover:bg-surface max-lg:group-data-[in-view=true]/reveal:bg-surface rounded-[28px] p-8 border border-brand-border [@media(hover:hover)_and_(min-width:64rem)]:group-hover:border-brand max-lg:group-data-[in-view=true]/reveal:border-brand shadow-card [@media(hover:hover)_and_(min-width:64rem)]:group-hover:-translate-y-1 max-lg:group-data-[in-view=true]/reveal:-translate-y-1 transition-all duration-300 flex flex-col items-start text-right">
        <div className="w-14 h-14 rounded-2xl bg-surface [@media(hover:hover)_and_(min-width:64rem)]:group-hover:bg-brand-subtle max-lg:group-data-[in-view=true]/reveal:bg-brand-subtle shadow-sm border border-brand-border flex items-center justify-center mb-6 transition-colors">
          <svg
            aria-hidden
            className="w-7 h-7 text-brand"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            {pillar.icon}
          </svg>
        </div>
        <h3 className="text-xl font-bold text-ink mb-3 [@media(hover:hover)_and_(min-width:64rem)]:group-hover:text-brand max-lg:group-data-[in-view=true]/reveal:text-brand transition-colors">
          {pillar.title}
        </h3>
        <p className="text-body text-[15px] leading-loose">{pillar.desc}</p>
      </div>
    </div>
  );
}

export function GoalBanner() {
  return (
    <div className="mt-14 max-w-4xl mx-auto relative">
      <div
        aria-hidden
        className="absolute -inset-4 rounded-[36px] bg-brand-subtle/60 blur-2xl"
      />
      <div className="relative flex flex-col sm:flex-row items-center gap-4 sm:gap-5 bg-surface/90 backdrop-blur-sm rounded-[28px] p-6 sm:p-8 border border-brand-border shadow-raised text-center sm:text-right">
        <span className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-subtle text-brand flex items-center justify-center">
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
        <p className="text-ink text-base sm:text-lg font-medium leading-loose">
          <span className="font-bold text-brand-strong">هدفنا الأسمى:</span>{" "}
          تمكين المساجد والمؤسسات التعليمية من أدائها لرسالتها التربوية والتزكوية بأعلى كفاءة وجاذبية.
        </p>
      </div>
    </div>
  );
}
