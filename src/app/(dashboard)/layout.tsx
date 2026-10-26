import AdminGuard from "@@/components/auth/AdminGuard";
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
        <main className="min-w-0 flex-1 overflow-y-auto p-5 lg:p-8">{children}</main>
      </div>
    </AdminGuard>
  );
}
