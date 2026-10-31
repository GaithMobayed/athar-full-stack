import AuthPageGuard from "@@/components/auth/AuthPageGuard";
import RegisterPage from "@/user-app/auth/RegisterPage";

export default function Page() {
  return (
    <AuthPageGuard>
      <RegisterPage />
    </AuthPageGuard>
  );
}
