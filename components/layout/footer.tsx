import Image from "next/image";
import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { LuMail, LuMapPin } from "react-icons/lu";
import PageLink from "@/components/layout/page-link";
import Container from "@/components/ui/container";
import { contact } from "@/content/contact";

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
  icon?: IconType;
};

const socialLinks: FooterLink[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/upintersoc",
    external: true,
    icon: FaFacebookF,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/upintersoc",
    external: true,
    icon: FaInstagram,
  },
  {
    label: "X",
    href: "https://x.com/upintersoc",
    external: true,
    icon: FaXTwitter,
  },
];

const quickLinks: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
];

const contactDetails: FooterLink[] = [
  { icon: LuMail, label: contact.email, href: `mailto:${contact.email}` },
  { icon: LuMapPin, label: contact.address, href: contact.map, external: true },
];

const textLinkClassName = "opacity-80 transition-opacity hover:opacity-100";

const socialLinkClassName =
  "inline-flex size-11 items-center justify-center rounded-full border border-secondary/30 opacity-90 transition hover:border-secondary hover:opacity-100";

function FooterAnchor({
  label,
  href,
  external,
  icon: Icon,
  iconOnly = false,
  className,
}: FooterLink & { className: string; iconOnly?: boolean }) {
  const content = (
    <>
      {Icon && (
        <Icon
          aria-hidden="true"
          className={iconOnly ? "size-5" : "mt-1 size-4 shrink-0"}
        />
      )}
      {iconOnly ? <span className="sr-only">{label}</span> : label}
    </>
  );

  if (href.startsWith("mailto:")) {
    return (
      <a className={className} href={href}>
        {content}
      </a>
    );
  }

  if (external) {
    return (
      <a
        className={className}
        href={href}
        title={iconOnly ? label : undefined}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <PageLink className={className} href={href}>
      {content}
    </PageLink>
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
        className="mb-4.5 font-sans text-label font-extrabold tracking-[0.14em] text-secondary uppercase"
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

      <Container className="grid gap-12 py-section lg:grid-cols-[1.2fr_1fr] lg:gap-20">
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
              <h2 className="text-card" id="footer-heading">
                UP Interactive Society
              </h2>
            </div>
            <p className="mt-4 max-w-md text-balance text-secondary/80">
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
                  <FooterAnchor
                    {...link}
                    iconOnly
                    className={socialLinkClassName}
                  />
                </li>
              ))}
            </ul>
          </FooterSection>
        </div>

        <div className="grid content-start gap-10 sm:grid-cols-[auto_1fr] sm:gap-16">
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
            <address className="grid gap-2 not-italic">
              {contactDetails.map((link) => (
                <p key={link.href}>
                  <FooterAnchor
                    {...link}
                    className={`inline-flex items-start gap-2.5 ${textLinkClassName}`}
                  />
                </p>
              ))}
            </address>
          </FooterSection>
        </div>
      </Container>

      <Container className="border-t border-secondary/20 py-6 text-label text-secondary/70">
        <p>© UP Interactive Society</p>
      </Container>
    </footer>
  );
}
