import Navbar from "@@/components/Navbar";
import Footer from "@@/components/Footer";
import Button from "@@/components/ui/button";
import Link from "next/link";

const navLinks = [
  { label: "الرئيسية", href: "#hero" },
  { label: "من نحن", href: "#about" },
  { label: "أعمالنا", href: "#works" },
  { label: "المعرض", href: "#gallery" },
  { label: "تواصل معنا", href: "#contact" },
];

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar>
        <ul className="hidden text-sm font-medium md:flex md:items-center md:gap-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="hover:text-[var(--color-athar-hover)] transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <Link href="/login">
          <Button variant="primary" size="md">
            تسجيل الدخول
          </Button>
        </Link>
      </Navbar>
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
