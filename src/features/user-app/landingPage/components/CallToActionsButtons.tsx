"use client";
import Button from "@@/components/ui/button";
import { ArrowLeft } from "./sectionParts";
import { useRouter } from "next/navigation";

export default function CallToActionsButtons() {
  const router = useRouter();
  const moveToLogin = () => router.push("/login");
  const moveToGallery = () => router.push("/books");
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
      <Button variant="primary" onClick={moveToGallery}>
        <span className="flex items-center gap-2">
          تصفّح المناهج
          <ArrowLeft className="w-4 h-4 transition-transform [@media(hover:hover)_and_(min-width:64rem)]:group-hover:-translate-x-1" />
        </span>
      </Button>

      <Button variant="secondary" onClick={moveToLogin}>
        تسجيل الدخول
      </Button>
    </div>
  );
}
