import React from "react";
import SectionContainer from "@@/components/ui/sectionContainer";
import {
  Highlight,
  IslamicPattern,
} from "../components/sectionParts";
import {
  BeneficiaryCard,
  type BeneficiaryItem,
} from "../components/CTAComponents";
import CallToActionsButtons from "../components/CallToActionsButtons";
import {
  ScrollReveal,
  ScrollRevealItem,
} from "../components/ScrollReveal";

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
      className="py-16 md:py-24 bg-brand-surface relative overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute -top-24 -right-24 w-105 h-105 rounded-full bg-brand-subtle/60 blur-3xl" />
        <div className="absolute -bottom-32 -left-10 w-90 h-90 rounded-full bg-brand-subtle/40 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <div
          aria-hidden
          className="absolute inset-0 -translate-x-3 translate-y-3 rounded-[36px] border-2 border-brand-border"
        />

        <div className="relative bg-surface/90 backdrop-blur-sm rounded-[36px] border border-brand-border shadow-raised overflow-hidden px-6 py-12 sm:px-12 sm:py-16 text-center">
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none mask-[radial-gradient(ellipse_at_center,transparent_30%,black_100%)] [-webkit-mask-image:radial-gradient(ellipse_at_center,transparent_30%,black_100%)]"
          >
            <IslamicPattern id="pattern-cta" />
          </div>

          <ScrollReveal stagger className="relative z-10">
            <ScrollRevealItem>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 text-sm font-semibold text-brand-strong bg-surface border border-brand-border rounded-full shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-brand" />
                أثرٌ يمتدّ
              </span>
            </ScrollRevealItem>

            <ScrollRevealItem>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-ink leading-[1.6] mb-6 max-w-3xl mx-auto">
                نؤمن أنّ قيمة العمل التعليمي لا تُقاس بعدد صفحاته، بل{" "}
                <Highlight>بعظيم أثره ونفعه</Highlight>.
              </h2>
            </ScrollRevealItem>

            <ScrollRevealItem>
              <p className="text-body text-base sm:text-lg leading-loose max-w-2xl mx-auto mb-10">
                نسعى إلى بناء تجربة تعليمية يستفيد منها{" "}
                <span className="text-ink font-bold">الطالب</span>، ويجد
                فيها <span className="text-ink font-bold">المدرّس</span>{" "}
                عونًا له، وتجد فيها{" "}
                <span className="text-ink font-bold">
                  المؤسسات التعليمية
                </span>{" "}
                مواد تساعدها على تطوير عملها.
              </p>
            </ScrollRevealItem>

            <ScrollReveal
              stagger
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12 max-w-3xl mx-auto"
            >
              {beneficiaries.map((b) => (
                <ScrollRevealItem key={b.title}>
                  <BeneficiaryCard item={b} />
                </ScrollRevealItem>
              ))}
            </ScrollReveal>

            <ScrollRevealItem>
              <CallToActionsButtons />
            </ScrollRevealItem>
          </ScrollReveal>
        </div>
      </div>
    </SectionContainer>
  );
}
