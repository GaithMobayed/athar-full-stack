"use client";

import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import Navbar from "@@/components/Navbar";
import Footer from "@@/components/Footer";
import AuthEntryControl from "@@/components/auth/AuthEntryControl";
import { staggerContainer, staggerItem } from "@/lib/motion/variants";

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
          <motion.ul
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="hidden text-sm font-medium md:flex md:items-center md:gap-6"
          >
            {navLinks.map((link) => (
              <motion.li key={link.href} variants={staggerItem}>
                <a
                  href={link.href}
                  className="text-body transition-colors hover:text-brand-strong"
                >
                  {link.label}
                </a>
              </motion.li>
            ))}
          </motion.ul>
        )}
        <AuthEntryControl />
      </Navbar>
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
