import { BookText } from "lucide-react";
import ComingSoonPage from "@/dashboard-app/components/ComingSoonPage";

export default function Page() {
  return (
    <ComingSoonPage
      title="السلاسل"
      description="ستتمكن قريباً من إدارة السلاسل التعليمية وتنظيم الكتب ضمنها."
      icon={BookText}
    />
  );
}
