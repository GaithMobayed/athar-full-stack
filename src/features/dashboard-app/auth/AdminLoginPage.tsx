import Image from "next/image";
import logo from "@@/assests/logo.svg";
import AdminLoginForm from "./components/AdminLoginForm";

export default function AdminLoginPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-canvas px-4 py-12"
      dir="rtl"
    >
      <div
        aria-hidden
        className="fixed inset-0 bg-linear-to-br from-brand-subtle via-canvas to-slate-100 pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-surface rounded-2xl shadow-raised border border-line p-8 sm:p-10">
          <div className="flex flex-col items-center gap-3 mb-8">
            <Image src={logo} alt="شعار أثَر" height={52} priority />
            <div className="text-center">
              <h1 className="text-xl font-extrabold text-ink">
                لوحة تحكم أثَر
              </h1>
              <p className="mt-1 text-sm text-body">
                يُسمح بالدخول للمشرفين فقط
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-line" />
            <span className="text-xs text-muted font-medium">
              تسجيل الدخول
            </span>
            <div className="flex-1 h-px bg-line" />
          </div>
          <AdminLoginForm />
        </div>

        <p className="mt-6 text-center text-xs text-muted">
          هذه المنطقة مخصصة للمشرفين المعتمدين فقط
        </p>
      </div>
    </div>
  );
}
