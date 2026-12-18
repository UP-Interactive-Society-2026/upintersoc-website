import type { Metadata } from "next";
import Footer from "@/components/layout/footer";
import NavigationBar from "@/components/layout/navigation-bar";
import "./globals.css";

export const metadata: Metadata = {
  title: "UP Interactive Society",
  description:
    "UP Interactive Society is the Computer Science student organization at UP Tacloban.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-secondary text-primary antialiased">
        <NavigationBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
