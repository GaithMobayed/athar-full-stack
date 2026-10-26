import { QrCode } from "lucide-react";
import ComingSoonPage from "@/dashboard-app/components/ComingSoonPage";

export default function Page() {
  return (
    <ComingSoonPage
      title="فيديوهات QR"
      description="ستتمكن قريباً من إدارة فيديوهات QR وربطها بالمحتوى التعليمي."
      icon={QrCode}
    />
  );
}
