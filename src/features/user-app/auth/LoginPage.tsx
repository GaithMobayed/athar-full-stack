import Link from "next/link";
import AuthCard from "./components/AuthCard";
import LoginForm from "./components/loginForm";

export default function LoginPage() {
  return (
    <AuthCard
      title="تسجيل الدخول"
      subtitle="أهلاً بعودتك، سجّل دخولك للمتابعة"
      footer={
        <>
          ليس لديك حساب؟{" "}
          <Link
            href="/register"
            className="font-semibold text-cyan-700 hover:text-cyan-600 underline underline-offset-2"
          >
            أنشئ حساباً
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthCard>
  );
}
