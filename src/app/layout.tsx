import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";
import Navbar from "@@/components/navbar/Navbar";
import Footer from "@@/components/footer/Footer";
import Button from "@@/components/button/Button";

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "700", "800", "900"],
  variable: "--font-tajawal",
});

export const metadata: Metadata = {
  title: "أثَر | علم .. فكر .. روح",
  description:
    "فريق عمل خيري يسعى إلى تيسير العلوم الشرعية وتقريبها إلى مختلف فئات المجتمع",
};

const navLinks = [
  { label: "الرئيسية", href: "#hero" },
  { label: "من نحن", href: "#about" },
  { label: "أعمالنا", href: "#works" },
  { label: "المعرض", href: "#gallery" },
  { label: "تواصل معنا", href: "#contact" },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={tajawal.variable}>
      <body className="antialiased flex flex-col min-h-screen">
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
          <Button href="/auth/signin" type="primary">
            تسجيل الدخول
          </Button>
        </Navbar>
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
