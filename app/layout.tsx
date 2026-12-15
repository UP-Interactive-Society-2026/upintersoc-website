import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UP Interactive Society",
  description:
    "UP Interactive Society is the Computer Science student organization at UP Tacloban.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
