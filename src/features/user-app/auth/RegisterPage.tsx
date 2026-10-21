import Link from "next/link";
import AuthCard from "./components/AuthCard";
import RegisterForm from "./components/registerForm";

export default function RegisterPage() {
  return (
    <AuthCard
      title="إنشاء حساب جديد"
      subtitle="انضم إلى أثَر واستفد من المحتوى العلمي"
      footer={
        <>
          لديك حساب بالفعل؟{" "}
          <Link
            href="/login"
            className="font-semibold text-cyan-700 hover:text-cyan-600 underline underline-offset-2"
          >
            تسجيل الدخول
          </Link>
        </>
      }
    >
      <RegisterForm />
    </AuthCard>
  );
}
