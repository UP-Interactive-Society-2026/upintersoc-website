import type { Metadata } from "next";
import { Inter, Red_Hat_Display } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { NavigationBar } from "@/components/layout/NavigationBar";
import { site } from "@/content/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const redHatDisplay = Red_Hat_Display({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-red-hat-display",
});

export const metadata: Metadata = {
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  // Remove this line at launch, so that search engines can list the site
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${redHatDisplay.variable}`}
      // Next.js then turns off smooth scrolling while the page changes
      data-scroll-behavior="smooth"
    >
      <body className="min-h-screen bg-secondary font-sans text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only rounded-full bg-primary px-5.5 py-3.25 font-bold text-secondary focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-30 focus:px-5.5 focus:py-3.25"
        >
          Skip to main content
        </a>
        <NavigationBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
