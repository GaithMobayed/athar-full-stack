import Image from "next/image";
import logo from "@@/assests/logo.svg";

type NavbarProps = {
  children?: React.ReactNode;
};

export default function Navbar({ children }: NavbarProps) {
  return (
    <header className="w-full bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo — links to hero section */}
        <a href="#hero">
          <Image src={logo} alt="شعار أثَر" height={64} priority />
        </a>

        {/* Hidden on small screens, visible from md up */}
          {children}
        
      </nav>
    </header>
  );
}
