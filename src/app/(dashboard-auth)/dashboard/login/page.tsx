import AuthPageGuard from "@@/components/auth/AuthPageGuard";
import AdminLoginPage from "@/dashboard-app/auth/AdminLoginPage";

export default function Page() {
  return (
    <AuthPageGuard redirectTo={{ admin: "/dashboard/overview", user: "/" }}>
      <AdminLoginPage />
    </AuthPageGuard>
  );
}
