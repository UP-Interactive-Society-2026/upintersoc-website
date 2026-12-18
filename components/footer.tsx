import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary px-5 py-16 pb-6 text-secondary" id="contact">
      <div className="mx-auto grid max-w-295 grid-cols-[1.5fr_repeat(3,1fr)] gap-12 max-md:grid-cols-1 max-md:gap-9">
        <section aria-labelledby="footer-heading">
          <h2
            className="mb-4.5 text-xl font-bold tracking-normal normal-case"
            id="footer-heading"
          >
            UP Interactive Society
          </h2>
          <p>The Computer Science student organization at UP Tacloban.</p>
        </section>

        <section aria-labelledby="contact-heading">
          <h2
            className="mb-4.5 text-[0.78rem] font-bold tracking-[0.12em] uppercase"
            id="contact-heading"
          >
            Contact
          </h2>
          <address className="not-italic opacity-80">
            <p>[Email address]</p>
            <p>UP Tacloban</p>
          </address>
        </section>

        <section aria-labelledby="social-heading">
          <h2
            className="mb-4.5 text-[0.78rem] font-bold tracking-[0.12em] uppercase"
            id="social-heading"
          >
            Follow us
          </h2>
          <ul className="m-0 grid list-none gap-2 p-0">
            <li>
              <a
                href="https://www.facebook.com/upintersoc"
                target="_blank"
                rel="noreferrer"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/upintersoc"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://x.com/upintersoc"
                target="_blank"
                rel="noreferrer"
              >
                X
              </a>
            </li>
          </ul>
        </section>

        <section aria-labelledby="quick-links-heading">
          <h2
            className="mb-4.5 text-[0.78rem] font-bold tracking-[0.12em] uppercase"
            id="quick-links-heading"
          >
            Quick links
          </h2>
          <ul className="m-0 grid list-none gap-2 p-0">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
          </ul>
        </section>
      </div>

      <p className="mx-auto mt-12 max-w-295 border-t border-secondary/25 pt-6 text-[0.82rem] opacity-70">
        © UP Interactive Society
      </p>
    </footer>
  );
}
