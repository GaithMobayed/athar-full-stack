import React from "react";
import SectionContainer from "@@/components/ui/sectionContainer";
import {
  SectionHeader,
  Highlight,
  Glows,
  FadedPattern,
} from "../components/sectionParts";
import {
  ProblemCard,
  ImpactBanner,
  type ProblemItem,
} from "../components/ProblemComponents";
import {
  ScrollReveal,
  ScrollRevealItem,
} from "../components/ScrollReveal";

const problems: ProblemItem[] = [
  {
    id: "interaction",
    title: "ضعف التفاعل",
    desc: "غياب الأنشطة التفاعلية والوسائل المبتكرة التي تجذب انتباه الطالب أثناء الحلقة.",
    iconColor: "text-rose-500",
    iconBg: "bg-rose-50",
    border:
      "border-rose-100 [@media(hover:hover)_and_(min-width:64rem)]:group-hover:border-rose-300 max-lg:group-data-[in-view=true]/reveal:border-rose-300",
    glow: "bg-rose-200/40",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
      />
    ),
  },
  {
    id: "too-long",
    title: "إطالة مملة",
    desc: "حشو المناهج بتفاصيل فرعية تشتت تركيز الطالب وتشعره بالثقل والملل.",
    iconColor: "text-amber-500",
    iconBg: "bg-amber-50",
    border:
      "border-amber-100 [@media(hover:hover)_and_(min-width:64rem)]:group-hover:border-amber-300 max-lg:group-data-[in-view=true]/reveal:border-amber-300",
    glow: "bg-amber-200/40",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
  },
  {
    id: "too-short",
    title: "اختصار مخل",
    desc: "حذف مفاهيم أساسية وتزكوية جوهرية للوصول للسرعة على حساب الاستيعاب العميق.",
    iconColor: "text-orange-500",
    iconBg: "bg-orange-50",
    border:
      "border-orange-100 [@media(hover:hover)_and_(min-width:64rem)]:group-hover:border-orange-300 max-lg:group-data-[in-view=true]/reveal:border-orange-300",
    glow: "bg-orange-200/40",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13 10V3L4 14h7v7l9-11h-7z"
      />
    ),
  },
];

export default function ProblemSection() {
  return (
    <SectionContainer
      id="challenges"
      className="py-16 md:py-24 bg-brand-surface relative overflow-hidden"
    >
      <Glows />
      <FadedPattern id="pattern-problem" side="left" />

      <div className="relative z-10">
        <ScrollReveal>
          <SectionHeader
            badge="التحديات الميدانية"
            title={
              <>
                مشاكل المناهج في دورات <Highlight>القرآن الكريم</Highlight>
              </>
            }
            desc="تحديات رئيسة تواجه المسار التعليمي والتزكوي في الحلقة القرآنية"
            className="max-w-2xl"
          />
        </ScrollReveal>

        <ScrollReveal
          stagger
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-14"
        >
          {problems.map((item) => (
            <ScrollRevealItem key={item.id}>
              <ProblemCard item={item} />
            </ScrollRevealItem>
          ))}
        </ScrollReveal>

        <ScrollReveal>
          <ImpactBanner />
        </ScrollReveal>
      </div>
    </SectionContainer>
  );
}
