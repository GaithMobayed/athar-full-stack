"use client"; // ✅ 1. Add this at the very top of the file
import Button from "@@/components/ui/button";
import { ArrowLeft } from "./sectionParts";
import { useRouter } from "next/navigation";

interface CallToActionsButtonsProps {}

export default function CallToActionsButtons(props: CallToActionsButtonsProps) {
  const router = useRouter();
  const moveToLogin = () => router.push("./login");
  const moveToGallery = () => router.push("./gallery");
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
      {/* Primary Button */}
      <Button variant="primary" onClick={moveToGallery}>
        <span className="flex items-center gap-2">
          تصفّح المناهج
          {/* The 'group-hover' works automatically because we added 'group' to the base button! */}
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        </span>
      </Button>

      {/* Secondary Button (Previously called ghost in your prompt) */}
      <Button variant="secondary" onClick={moveToLogin}>
        تسجيل الدخول
      </Button>
    </div>
  );
}
