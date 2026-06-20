import type { Metadata } from "next";
import { Manrope, Tajawal } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-tajawal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "StudioFlow CRM",
  description: "Premium appointment management for professional photography studios.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${manrope.variable} ${tajawal.variable} h-full`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full bg-bg-primary antialiased"
        data-language="en"
        suppressHydrationWarning
      >
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
