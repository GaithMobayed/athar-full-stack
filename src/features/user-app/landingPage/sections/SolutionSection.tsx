import React from "react";
import SectionContainer from "@@/components/ui/sectionContainer";
import {
  SectionHeader,
  Highlight,
  Glows,
  FadedPattern,
} from "../components/sectionParts";
import {
  PillarCard,
  GoalBanner,
  type PillarItem,
} from "../components/SolutionComponents";
import {
  ScrollReveal,
  ScrollRevealItem,
} from "../components/ScrollReveal";

const solutionPillars: PillarItem[] = [
  {
    id: "authentic",
    title: "أصالة المادة ووضوح العرض",
    desc: "مناهج علمية وفكرية وتزكوية منظمة ومختصرة، تعتمد الأصالة العلمية بأسلوب ميسر.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
      />
    ),
  },
  {
    id: "design",
    title: "جاذبية التصميم والوسائل",
    desc: "إعداد ملفات ووسائل تعليمية وإخراج فني مشوق يعين المساجد ويجذب اهتمام المتعلم.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
      />
    ),
  },
  {
    id: "engagement",
    title: "تعزيز تفاعل الطلاب",
    desc: "تحسين طريقة تقديم الدروس لتجاوز الرتابة، وبناء شغف حقيقي بالعلوم الشرعية.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13 10V3L4 14h7v7l9-11h-7z"
      />
    ),
  },
];

export default function SolutionSection() {
  return (
    <SectionContainer
      id="solution"
      className="py-16 md:py-24 bg-white relative overflow-hidden"
    >
      <Glows />
      <FadedPattern id="pattern-solution" side="right" />

      <div className="relative z-10">
        <ScrollReveal>
          <SectionHeader
            badge="رؤيتنا في الحل"
            title={
              <>
                كيف يقدّم <Highlight>أثَر</Highlight> الحل؟
              </>
            }
            desc="نعمل على إعداد مناهج تعليمية متنوعة تجمع بين أصالة المادة العلمية، ووضوح العرض، وجاذبيّة التصميم، من خلال مناهج مختصرة ومنظّمة نسعى من خلالها إلى تحسين تقديم الدروس وتعزيز تفاعل الطلاب."
          />
        </ScrollReveal>

        <ScrollReveal
          stagger
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {solutionPillars.map((pillar) => (
            <ScrollRevealItem key={pillar.id}>
              <PillarCard pillar={pillar} />
            </ScrollRevealItem>
          ))}
        </ScrollReveal>

        <ScrollReveal>
          <GoalBanner />
        </ScrollReveal>
      </div>
    </SectionContainer>
  );
}
