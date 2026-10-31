import { IslamicPattern } from "@/user-app/landingPage/components/sectionParts";
import Image from "next/image";
import logo from "@@/assests/logo.svg";

interface AuthCardProps {
  title: string;
  subtitle: string;
  footer: React.ReactNode;
  children: React.ReactNode;
}

export default function AuthCard({
  title,
  subtitle,
  footer,
  children,
}: AuthCardProps) {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-brand-surface overflow-hidden px-4 py-12">
      <div
        aria-hidden
        className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-cyan-200/40 blur-3xl pointer-events-none"
      />

      <div
        aria-hidden
        className="absolute -bottom-40 -left-20 w-[400px] h-[400px] rounded-full bg-sky-200/40 blur-3xl pointer-events-none"
      />

      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none
                   [mask-image:radial-gradient(ellipse_at_center,transparent_40%,black_100%)]
                   [-webkit-mask-image:radial-gradient(ellipse_at_center,transparent_40%,black_100%)]"
      >
        <IslamicPattern id="auth-bg-pattern" className="opacity-[0.07]" />
      </div>

      <div
        dir="rtl"
        className="relative z-10 w-full max-w-md bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl shadow-cyan-900/10 border border-cyan-100 p-8 sm:p-10"
      >
        <div className="flex justify-center mb-6">
          <Image src={logo} alt="شعار أثَر" height={56} priority />
        </div>

        <div className="text-center mb-8 pointer-events-none">
          <h1 className="text-2xl font-extrabold text-slate-800">{title}</h1>
          <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
        </div>

        {children}

        <div className="mt-6 text-center text-sm text-slate-500">{footer}</div>
      </div>
    </div>
  );
}
