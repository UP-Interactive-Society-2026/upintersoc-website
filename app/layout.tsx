import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Footer from "@/components/layout/footer";
import NavigationBar from "@/components/layout/navigation-bar";
import ScrollToTop from "@/components/layout/scroll-to-top";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "UP Interactive Society",
  description:
    "UP Interactive Society is the Computer Science student organization at UP Tacloban.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="min-h-screen bg-secondary font-sans text-primary antialiased">
        <NavigationBar />
        <ScrollToTop />
        {children}
        <Footer />
      </body>
    </html>
  );
}
