import AuthPageGuard from "@@/components/auth/AuthPageGuard";
import LoginPage from "@/user-app/auth/LoginPage";

export default function Page() {
  return (
    <AuthPageGuard>
      <LoginPage />
    </AuthPageGuard>
  );
}
