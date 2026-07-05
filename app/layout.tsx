import type { Metadata } from "next";
import { Manrope, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/constants";
import CursorGlow from "@/components/CursorGlow";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["300", "500", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Prism Digital | Building Brands. Creating Impact.",
    template: "%s | Prism Digital",
  },
  description:
    "Prism Digital is a premium digital marketing agency turning one business into every growth channel it needs — Branding, Websites, SEO, Social Media, Content and Performance Marketing.",
  keywords: [
    "digital marketing agency",
    "branding agency India",
    "website development",
    "SEO agency",
    "social media management",
    "performance marketing",
    "Prism Digital",
  ],
  authors: [{ name: "Prism Digital" }],
  openGraph: {
    title: "Prism Digital | Building Brands. Creating Impact.",
    description:
      "A premium digital marketing agency turning one business into every growth channel it needs.",
    url: SITE.url,
    siteName: "Prism Digital",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prism Digital | Building Brands. Creating Impact.",
    description:
      "A premium digital marketing agency turning one business into every growth channel it needs.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${manrope.variable} ${inter.variable} ${jetbrainsMono.variable} font-body bg-ink text-white antialiased`}
      >
        <ScrollProgress />
        <CursorGlow />
        {children}
        <WhatsAppFloat />
        <BackToTop />
      </body>
    </html>
  );
}
