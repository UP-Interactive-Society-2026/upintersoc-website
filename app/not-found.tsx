import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto grid min-h-[calc(100vh-84px)] w-[calc(100%-40px)] max-w-295 place-items-center py-18 pb-24 max-sm:w-[calc(100%-28px)] max-sm:pt-12">
      <section className="max-w-190 rounded-4xl border border-primary/20 bg-primary/8 p-[clamp(32px,7vw,80px)] text-center max-sm:rounded-3xl">
        <p
          className="m-0 text-[clamp(6rem,20vw,12rem)] font-black leading-[0.8] text-primary/20"
          aria-hidden="true"
        >
          404
        </p>
        <p className="mb-3 text-[0.78rem] font-extrabold tracking-[0.14em] uppercase">
          Lost in the network
        </p>
        <h1 className="mt-6 m-0 text-[clamp(2.8rem,8vw,6rem)] leading-[0.94] tracking-[-0.06em]">
          Page not found
        </h1>
        <p className="mt-6 mb-8 text-[1.1rem]">This page does not exist.</p>
        <Link
          className="inline-flex min-h-12.5 items-center justify-center rounded-full border-2 border-primary bg-primary px-5.5 py-3.25 font-extrabold text-secondary no-underline transition hover:-translate-y-0.5 hover:bg-transparent hover:text-primary"
          href="/"
        >
          Go to the Home page
        </Link>
      </section>
    </main>
  );
}
