import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";
import QueryProvider from "@@/components/providers/QueryProvider";
import AuthBootstrap from "@@/components/auth/AuthBootstrap";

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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={tajawal.variable}>
      <body className="antialiased flex flex-col min-h-screen">
        <QueryProvider>
          <AuthBootstrap>{children}</AuthBootstrap>
        </QueryProvider>
      </body>
    </html>
  );
}
