"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

type PageLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
};

// Next.js keeps the scroll position when a link opens the page that is already
// open, for example from /about#contact to /about.
export function PageLink({ href, onClick, ...props }: PageLinkProps) {
  return (
    <Link
      href={href}
      onClick={(event) => {
        onClick?.(event);
        const is_plain_click =
          !event.defaultPrevented &&
          event.button === 0 &&
          !event.metaKey &&
          !event.ctrlKey &&
          !event.shiftKey &&
          !event.altKey;
        if (is_plain_click && window.location.pathname === href) {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        }
      }}
      {...props}
    />
  );
}
