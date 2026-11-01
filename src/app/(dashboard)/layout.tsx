import AdminGuard from "@@/components/auth/AdminGuard";
import IslamicBackground from "@@/components/ui/IslamicBackground";
import Sidebar from "@/dashboard-app/components/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminGuard>
      <div className="flex min-h-screen flex-col bg-canvas lg:h-screen lg:flex-row lg:overflow-hidden" dir="rtl">
        <Sidebar />
        <main className="relative isolate min-w-0 flex-1 overflow-y-auto bg-canvas p-5 lg:p-8">
          <IslamicBackground patternId="pattern-dashboard" showGlows={false} />
          <div className="relative z-10">{children}</div>
        </main>
      </div>
    </AdminGuard>
  );
}
