import Link from "next/link";

export default function NavigationBar() {
  return (
    <header className="sticky top-0 z-10 border-b border-primary/20 bg-secondary/94 backdrop-blur-xl">
      <nav
        className="mx-auto flex min-h-21 w-[calc(100%-40px)] max-w-295 items-center justify-between gap-8 max-sm:min-h-18 max-sm:w-[calc(100%-28px)]"
        aria-label="Main navigation"
      >
        <Link
          className="inline-flex items-center gap-3 font-bold no-underline"
          href="/"
          aria-label="UP Interactive Society home"
        >
          <span
            className="grid size-11 place-items-center rounded-full bg-primary text-[0.78rem] font-bold tracking-[0.08em] text-secondary max-sm:size-9.5"
            aria-hidden="true"
          >
            UP
          </span>
          <span className="text-[0.95rem] tracking-[0.02em] max-sm:hidden">
            Interactive Society
          </span>
        </Link>

        <ul className="m-0 flex list-none items-center gap-2 p-0 max-sm:gap-0.5">
          <li>
            <Link
              className="inline-block rounded-full px-3.5 py-2.5 text-[0.94rem] font-bold no-underline hover:bg-primary/8 max-sm:px-2 max-sm:text-[0.86rem]"
              href="/"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              className="inline-block rounded-full px-3.5 py-2.5 text-[0.94rem] font-bold no-underline hover:bg-primary/8 max-sm:px-2 max-sm:text-[0.86rem]"
              href="/about"
            >
              About
            </Link>
          </li>
          <li>
            <a
              className="inline-block rounded-full px-3.5 py-2.5 text-[0.94rem] font-bold no-underline hover:bg-primary/8 max-sm:px-2 max-sm:text-[0.86rem]"
              href="#contact"
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
