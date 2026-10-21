import React from "react";
import SectionContainer from "@@/components/ui/sectionContainer";
import Button from "@@/components/ui/button";
import {
  Highlight,
  IslamicPattern,
  ArrowLeft,
} from "../components/sectionParts";
import {
  BeneficiaryCard,
  type BeneficiaryItem,
} from "../components/CTAComponents";
import CallToActionsButtons from "../components/CallToActionsButtons";

const beneficiaries: BeneficiaryItem[] = [
  {
    title: "الطالب",
    desc: "تجربة ممتعة وشغف دائم",
    icon: (
      <>
        <path d="M22 10L12 5 2 10l10 5 10-5z" />
        <path d="M6 12v5c3 2 9 2 12 0v-5" />
      </>
    ),
  },
  {
    title: "المعلّم",
    desc: "وسائل ميسرة وتسهيل للتدريس",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </>
    ),
  },
  {
    title: "المؤسسات والمساجد",
    desc: "مناهج متكاملة ومحققة لأهدافها",
    icon: (
      <>
        <path d="M12 3a5 5 0 0 0-5 5v1h10V8a5 5 0 0 0-5-5z" />
        <path d="M4 21V12h16v9M9 21v-4a3 3 0 0 1 6 0v4" />
      </>
    ),
  },
];

export default function CTASection() {
  return (
    <SectionContainer
      id="impact-cta"
      className="py-16 md:py-24 bg-(--color-athar-tint-pale) relative overflow-hidden"
    >
      {/* Background glows */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute -top-24 -right-24 w-105 h-105 rounded-full bg-cyan-200/40 blur-3xl" />
        <div className="absolute -bottom-32 -left-10 w-90 h-90 rounded-full bg-sky-200/40 blur-3xl" />
      </div>

      {/* One big card holds the whole CTA */}
      <div className="relative z-10 max-w-5xl mx-auto">
        {/* offset frame */}
        <div
          aria-hidden
          className="absolute inset-0 -translate-x-3 translate-y-3 rounded-[36px] border-2 border-cyan-300/60"
        />

        <div className="relative bg-white/90 backdrop-blur-sm rounded-[36px] border border-cyan-100 shadow-2xl shadow-cyan-900/10 overflow-hidden px-6 py-12 sm:px-12 sm:py-16 text-center">
          {/* pattern inside the card, fades toward the center */}
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none mask-[radial-gradient(ellipse_at_center,transparent_30%,black_100%)] [-webkit-mask-image:radial-gradient(ellipse_at_center,transparent_30%,black_100%)]"
          >
            <IslamicPattern id="pattern-cta" />
          </div>

          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 text-sm font-semibold text-(--color-athar-primary) bg-white border border-cyan-100 rounded-full shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
              أثرٌ يمتدّ
            </span>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-800 leading-[1.6] mb-6 max-w-3xl mx-auto">
              نؤمن أنّ قيمة العمل التعليمي لا تُقاس بعدد صفحاته، بل{" "}
              <Highlight>بعظيم أثره ونفعه</Highlight>.
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-loose max-w-2xl mx-auto mb-10">
              نسعى إلى بناء تجربة تعليمية يستفيد منها{" "}
              <span className="text-slate-900 font-bold">الطالب</span>، ويجد
              فيها <span className="text-slate-900 font-bold">المدرّس</span>{" "}
              عونًا له، وتجد فيها{" "}
              <span className="text-slate-900 font-bold">
                المؤسسات التعليمية
              </span>{" "}
              مواد تساعدها على تطوير عملها.
            </p>

            {/* Beneficiaries */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12 max-w-3xl mx-auto">
              {beneficiaries.map((b) => (
                <BeneficiaryCard key={b.title} item={b} />
              ))}
            </div>

            {/* CTA button */}
            <CallToActionsButtons></CallToActionsButtons>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
