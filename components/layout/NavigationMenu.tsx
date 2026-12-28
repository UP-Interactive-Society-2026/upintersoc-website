"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import { PageLink } from "@/components/layout/PageLink";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "#contact" },
];

const linkClassName =
  "block rounded-full px-3.5 py-3 text-menu font-bold hover:bg-primary/8 aria-[current=page]:bg-primary/8 md:py-2.5";

export function NavigationMenu() {
  const pathname = usePathname();
  const [is_open, setIsOpen] = useState(false);
  const menu_ref = useRef<HTMLDivElement>(null);
  const button_ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!is_open) return;

    const close = () => setIsOpen(false);
    const closeFromOutside = (event: Event) => {
      if (!menu_ref.current?.contains(event.target as Node)) close();
    };
    const closeWithEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      button_ref.current?.focus();
    };

    document.addEventListener("pointerdown", closeFromOutside);
    document.addEventListener("focusin", closeFromOutside);
    document.addEventListener("keydown", closeWithEscape);
    window.addEventListener("popstate", close);

    return () => {
      document.removeEventListener("pointerdown", closeFromOutside);
      document.removeEventListener("focusin", closeFromOutside);
      document.removeEventListener("keydown", closeWithEscape);
      window.removeEventListener("popstate", close);
    };
  }, [is_open]);

  const Icon = is_open ? LuX : LuMenu;

  return (
    <div ref={menu_ref}>
      <button
        ref={button_ref}
        type="button"
        className="-mr-1.5 grid size-11 cursor-pointer place-items-center rounded-full hover:bg-primary/8 md:hidden"
        aria-label="Menu"
        aria-expanded={is_open}
        aria-controls="navigation-links"
        onClick={() => setIsOpen(!is_open)}
      >
        <Icon aria-hidden="true" className="size-6" />
      </button>

      <ul
        id="navigation-links"
        className={`${is_open ? "grid" : "hidden"} absolute inset-x-0 top-full gap-1 border-y border-primary/20 bg-secondary p-3.5 md:static md:flex md:gap-2 md:border-0 md:bg-transparent md:p-0`}
      >
        {links.map(({ label, href }) => (
          <li key={href}>
            {href.startsWith("#") ? (
              <a
                className={linkClassName}
                href={href}
                onClick={() => setIsOpen(false)}
              >
                {label}
              </a>
            ) : (
              <PageLink
                className={linkClassName}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                onClick={() => setIsOpen(false)}
              >
                {label}
              </PageLink>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
