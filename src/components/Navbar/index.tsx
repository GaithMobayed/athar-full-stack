import Image from "next/image";
import Link from "next/link";
import logo from "@@/assests/logo.svg";

type NavbarProps = {
  children?: React.ReactNode;
};

export default function Navbar({ children }: NavbarProps) {
  return (
    <header className="w-full bg-surface border-b border-line shadow-card">
      <nav className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" aria-label="العودة إلى الصفحة الرئيسية">
          <Image src={logo} alt="شعار أثَر" height={64} priority />
        </Link>

        {children}
      </nav>
    </header>
  );
}
