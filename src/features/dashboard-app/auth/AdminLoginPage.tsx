import Image from "next/image";
import logo from "@@/assests/logo.svg";
import AdminLoginForm from "./components/AdminLoginForm";

export default function AdminLoginPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12"
      dir="rtl"
    >
      <div
        aria-hidden
        className="fixed inset-0 bg-linear-to-br from-emerald-50 via-gray-50 to-gray-100 pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 sm:p-10">
          <div className="flex flex-col items-center gap-3 mb-8">
            <Image src={logo} alt="شعار أثَر" height={52} priority />
            <div className="text-center">
              <h1 className="text-xl font-extrabold text-gray-800">
                لوحة تحكم أثَر
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                يُسمح بالدخول للمشرفين فقط
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400 font-medium">
              تسجيل الدخول
            </span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          <AdminLoginForm />
        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          هذه المنطقة مخصصة للمشرفين المعتمدين فقط
        </p>
      </div>
    </div>
  );
}
