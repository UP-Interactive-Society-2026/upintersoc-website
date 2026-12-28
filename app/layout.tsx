import type { Metadata } from "next";
import { Inter, Red_Hat_Display } from "next/font/google";
import Footer from "@/components/layout/footer";
import NavigationBar from "@/components/layout/navigation-bar";
import ScrollToTop from "@/components/layout/scroll-to-top";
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
    default: "UP Interactive Society",
    template: "%s | UP Interactive Society",
  },
  description:
    "UP Interactive Society is the Computer Science student organization at UP Tacloban.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${redHatDisplay.variable}`}>
      <body className="min-h-screen bg-secondary font-sans text-ink antialiased">
        <NavigationBar />
        <ScrollToTop />
        {children}
        <Footer />
      </body>
    </html>
  );
}
