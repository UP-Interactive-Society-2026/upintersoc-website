"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

type PageLinkProps = Omit<ComponentProps<typeof Link>, "href" | "onClick"> & {
  href: string;
};

// Next.js keeps the scroll position when a link opens the page that is already
// open, for example from /about#contact to /about.
export default function PageLink({ href, ...props }: PageLinkProps) {
  const pathname = usePathname();

  return (
    <Link
      href={href}
      onClick={(event) => {
        const opensNewTab = event.metaKey || event.ctrlKey || event.shiftKey;
        if (pathname === href && !opensNewTab) {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        }
      }}
      {...props}
    />
  );
}
