import Link from "next/link";
import type { ReactNode } from "react";

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/upintersoc" },
  { label: "Instagram", href: "https://www.instagram.com/upintersoc" },
  { label: "X", href: "https://x.com/upintersoc" },
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
];

function FooterSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id}>
      <h2
        className="mb-4.5 text-[0.78rem] font-bold tracking-[0.12em] uppercase"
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
    <footer className="bg-primary px-5 pt-16 pb-6 text-secondary" id="contact">
      <div className="mx-auto grid max-w-295 grid-cols-1 gap-9 md:grid-cols-[1.5fr_repeat(3,1fr)] md:gap-12">
        <section aria-labelledby="footer-heading">
          <h2
            className="mb-4.5 text-xl font-bold tracking-normal normal-case"
            id="footer-heading"
          >
            UP Interactive Society
          </h2>
          <p>The Computer Science student organization at UP Tacloban.</p>
        </section>

        <FooterSection id="contact-heading" title="Contact">
          <address className="not-italic opacity-80">
            <p>[Email address]</p>
            <p>UP Tacloban</p>
          </address>
        </FooterSection>

        <FooterSection id="social-heading" title="Follow us">
          <ul className="grid gap-2">
            {socialLinks.map(({ label, href }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </FooterSection>

        <FooterSection id="quick-links-heading" title="Quick links">
          <ul className="grid gap-2">
            {quickLinks.map(({ label, href }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </FooterSection>
      </div>

      <p className="mx-auto mt-12 max-w-295 border-t border-secondary/25 pt-6 text-[0.82rem] opacity-70">
        © UP Interactive Society
      </p>
    </footer>
  );
}
