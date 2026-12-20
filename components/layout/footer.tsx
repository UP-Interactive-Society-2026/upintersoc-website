import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Container from "@/components/ui/container";

type FooterLink = { label: string; href: string; external?: boolean };

const socialLinks: FooterLink[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/upintersoc",
    external: true,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/upintersoc",
    external: true,
  },
  { label: "X", href: "https://x.com/upintersoc", external: true },
];

const quickLinks: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
];

const textLinkClassName = "opacity-90 transition-opacity hover:opacity-100";

const pillLinkClassName =
  "inline-flex min-h-11 items-center rounded-full border border-secondary/30 px-5 text-[0.9rem] font-bold opacity-90 transition hover:border-secondary hover:opacity-100";

function FooterAnchor({
  label,
  href,
  external,
  className,
}: FooterLink & { className: string }) {
  if (external) {
    return (
      <a
        className={className}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {label}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link className={className} href={href}>
      {label}
    </Link>
  );
}

function FooterSection({
  id,
  title,
  className = "",
  children,
}: {
  id: string;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className={className}>
      <h2
        className="mb-4.5 text-[0.78rem] font-bold tracking-[0.12em] text-secondary uppercase"
        id={id}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function Footer() {
  return (
    <footer
      className="relative isolate overflow-hidden bg-primary text-secondary"
      id="contact"
    >
      <div
        aria-hidden="true"
        className="h-1.5 bg-[linear-gradient(to_right,var(--color-blue),var(--color-teal),var(--color-green),var(--color-lime))]"
      />

      <Container className="grid gap-12 pt-16 pb-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div>
          <section aria-labelledby="footer-heading">
            <div className="flex items-center gap-4">
              <Image
                src="/Intersoc Official Logo.png"
                alt=""
                width={56}
                height={56}
                className="h-10 w-auto shrink-0 sm:h-12"
              />
              <h2
                className="text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.1] tracking-[-0.02em]"
                id="footer-heading"
              >
                UP Interactive Society
              </h2>
            </div>
            <p className="mt-4 max-w-md text-[1.05rem] text-secondary/80">
              The BS Computer Science student organization at UP Tacloban.
            </p>
          </section>

          <FooterSection
            id="social-heading"
            title="Follow us"
            className="mt-10"
          >
            <ul className="flex flex-wrap gap-3">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <FooterAnchor {...link} className={pillLinkClassName} />
                </li>
              ))}
            </ul>
          </FooterSection>
        </div>

        <div className="grid grid-cols-2 content-start gap-8">
          <FooterSection id="quick-links-heading" title="Quick links">
            <ul className="grid gap-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <FooterAnchor {...link} className={textLinkClassName} />
                </li>
              ))}
            </ul>
          </FooterSection>

          <FooterSection id="contact-heading" title="Contact">
            <address className="not-italic">
              <p>[Email address]</p>
              <p>UP Tacloban</p>
            </address>
          </FooterSection>
        </div>
      </Container>

      <Container className="border-t border-secondary/20 py-6 text-[0.82rem] text-secondary/70">
        <p>© UP Interactive Society</p>
      </Container>
    </footer>
  );
}
