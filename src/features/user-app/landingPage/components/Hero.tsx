import Image from "next/image";
import SectionContainer from "@@/components/sectionContainer/SectionContainer";
import heroImage from "@@/assests/images/hero/heroImage.svg";
import logo from "@@/assests/logo.svg";
import Button from "@@/components/button/Button";

export default function Hero() {
  return (
    <SectionContainer
      id="hero"
      className="bg-linear-to-l from-[#b8e4ec] via-[#d7f0f5] to-[#e8f7fa] py-10 md:py-15"
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 md:gap-8">

       
        <div className="w-full md:w-1/2 flex flex-col items-center text-center gap-6 order-1">

         
          <Image alt="عائلة مسلمة تتعلم"
            className="w-full max-w-[280px] sm:max-w-[340px] h-auto object-contain "
            priority 
            src={logo} /> 

         
          <p className="text-gray-800 text-lg leading-relaxed max-w-md">
            فريق عمل خيري يسعى إلى تيسير العلوم الشرعية وتقريبها إلى مختلف فئات
            المجتمع، من خلال إعداد المناهج والملفات العلمية والفكرية والتزكوية،
            وتطوير الوسائل التعليمية التي تعين المساجد على أداء رسالتها في
            التعليم والتربية.
          </p>

          <Button href="#about" type="primary">
            اقرأ المزيد
          </Button>
        </div>

       
        <div className="w-full md:w-1/2 flex justify-center items-end order-2">
          <Image
            src={heroImage}
            alt="عائلة مسلمة تتعلم"
            className="w-full max-w-lg "
            priority
          />
        </div>

      </div>
    </SectionContainer>
  );
}
