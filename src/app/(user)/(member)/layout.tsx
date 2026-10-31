"use client";

import { usePathname } from "next/navigation";
import Navbar from "@@/components/Navbar";
import Footer from "@@/components/Footer";
import AuthEntryControl from "@@/components/auth/AuthEntryControl";

const navLinks = [
  { label: "الرئيسية", href: "/#hero" },
  { label: "التحديات", href: "/#challenges" },
  { label: "الحلول", href: "/#solution" },
  { label: "أثرنا", href: "/#impact-cta" },
  { label: "تواصل معنا", href: "/#contact" },
];

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isBooksPage = pathname === "/books" || pathname.startsWith("/books/");

  return (
    <>
      <Navbar>
        {!isBooksPage && (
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
        )}
        <AuthEntryControl />
      </Navbar>
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
