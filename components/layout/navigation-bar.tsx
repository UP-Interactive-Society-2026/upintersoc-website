import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/container";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "#contact" },
];

const linkClassName =
  "inline-block rounded-full px-2 py-2.5 text-[0.86rem] font-bold hover:bg-primary/8 sm:px-3.5 sm:text-[0.94rem]";

export default function NavigationBar() {
  return (
    <header className="sticky top-0 z-10 border-b border-primary/20 bg-secondary/94 text-primary backdrop-blur-xl">
      <Container
        as="nav"
        className="flex min-h-18 items-center justify-between gap-8 sm:min-h-21"
        aria-label="Main navigation"
      >
        <Link
          className="inline-flex items-center gap-3 font-bold"
          href="/"
          aria-label="UP Interactive Society home"
        >
          <Image
            src="/Intersoc Official Logo.png"
            alt=""
            width={44}
            height={44}
            className="h-9.5 w-auto sm:h-11"
            priority
          />
          <span className="hidden text-[0.95rem] tracking-[0.02em] sm:block">
            UP Interactive Society
          </span>
        </Link>

        <ul className="flex items-center gap-0.5 sm:gap-2">
          {links.map(({ label, href }) => (
            <li key={href}>
              {href.startsWith("#") ? (
                <a className={linkClassName} href={href}>
                  {label}
                </a>
              ) : (
                <Link className={linkClassName} href={href}>
                  {label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </header>
  );
}
