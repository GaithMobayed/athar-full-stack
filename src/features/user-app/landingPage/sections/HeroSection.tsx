import Image from "next/image";
import SectionContainer from "@@/components/ui/sectionContainer";
import Button from "@@/components/ui/button";
import heroImage from "@@/assests/images/hero/Peaceful Qur’an Study Circle in Mosque.png";
import logo from "@@/assests/logo.svg";
import { Underline, IslamicPattern } from "../components/sectionParts";
import {
  FloatingBadge,
  BookIcon,
  MosqueIcon,
} from "../components/HeroComponents";
import CallToActionsButtons from "../components/CallToActionsButtons";

export default function HeroSection() {
  return (
    <SectionContainer
      id="hero"
      className="bg-[#edf9fc] relative overflow-hidden min-h-[calc(100vh-80px)] flex items-center py-12 lg:py-16"
    >
      {/* ── Background: soft glows + faded pattern ───────────────────── */}
      <div
        aria-hidden
        className="absolute -top-24 -right-24 w-105 h-105 rounded-full bg-cyan-200/40 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 left-10 w-90 h-90 rounded-full bg-sky-200/40 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute inset-y-0 right-0 w-full lg:w-[65%] pointer-events-none z-0
                   mask-[linear-gradient(to_left,black_35%,transparent_100%)]
                   [-webkit-mask-image:linear-gradient(to_left,black_35%,transparent_100%)]"
      >
        <IslamicPattern id="pattern-hero" />
      </div>

      {/* ── Content ──────────────────────────────────────────────────── */}
      <div
        dir="rtl"
        className="container mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-12 items-center gap-12 lg:gap-16"
      >
        {/* Text column (right side in RTL) */}
        <div className="md:col-span-7 flex flex-col items-start text-right gap-6">
          <Image
            alt="شعار أثَر"
            className="w-full max-w-35 sm:max-w-40 h-auto object-contain"
            priority
            src={logo}
          />

          <h1 className="text-3xl sm:text-4xl lg:text-[3.4rem] font-extrabold text-slate-800 leading-[1.35]">
            تيسير العلوم الشرعية
            <br />
            وتقريبها{" "}
            <span className="relative inline-block text-cyan-600">
              للمجتمع
              <Underline />
            </span>
          </h1>

          <p className="text-slate-600 text-base sm:text-lg lg:text-xl leading-loose max-w-xl">
            فريق عمل خيري يسعى إلى تيسير العلوم الشرعية وتقريبها إلى مختلف فئات
            المجتمع، من خلال إعداد المناهج والملفات العلمية والفكرية والتزكوية،
            وتطوير الوسائل التعليمية التي تعين المساجد على أداء رسالتها في
            التعليم والتربية.
          </p>

          <CallToActionsButtons></CallToActionsButtons>
        </div>

        {/* Image column (left side in RTL) */}
        <div className="md:col-span-5 flex justify-center">
          <div className="relative w-full max-w-md">
            {/* glow behind card */}
            <div
              aria-hidden
              className="absolute -inset-6 rounded-[40px] bg-linear-to-br from-cyan-200/60 to-sky-200/30 blur-2xl"
            />
            {/* offset frame */}
            <div
              aria-hidden
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-[28px] border-2 border-cyan-300/60"
            />

            {/* main card */}
            <div className="relative bg-white/90 backdrop-blur-sm p-4 sm:p-5 border border-cyan-100 rounded-[28px] shadow-2xl shadow-cyan-900/10">
              <Image
                src={heroImage}
                alt="حلقة تعليم القرآن الكريم"
                className="w-full h-auto rounded-2xl object-cover"
                priority
              />
            </div>

            {/* floating badges */}
            <FloatingBadge
              className="-top-4 -right-2 sm:-right-6"
              icon={<BookIcon />}
              label="مناهج علمية"
            />
            <FloatingBadge
              className="-bottom-5 -left-2 sm:-left-6 [animation-delay:1.5s]"
              icon={<MosqueIcon />}
              label="وسائل تعليمية للمساجد"
            />
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
