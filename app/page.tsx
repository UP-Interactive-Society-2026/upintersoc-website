import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto min-h-[calc(100vh-84px)] w-[calc(100%-40px)] max-w-295 py-18 pb-24 max-sm:w-[calc(100%-28px)] max-sm:pt-12">
      <section className="grid grid-cols-[1.05fr_0.95fr] items-center gap-[clamp(36px,7vw,96px)] py-14 pb-24 max-md:grid-cols-1 max-md:pt-6 max-md:pb-16">
        <div>
          <p className="mb-3 text-[0.78rem] font-extrabold tracking-[0.14em] uppercase">
            UP Tacloban · Computer Science
          </p>
          <h1 className="m-0 text-[clamp(3.2rem,8vw,7.5rem)] leading-[0.94] tracking-[-0.06em] max-sm:text-[3.25rem]">
            [Headline]
          </h1>
          <p className="mt-7 mb-8 max-w-152.5 text-[clamp(1.1rem,2vw,1.35rem)]">
            UP Interactive Society is the Computer Science student organization
            at UP Tacloban.
          </p>
          <Link
            className="inline-flex min-h-12.5 items-center justify-center rounded-full border-2 border-primary bg-primary px-5.5 py-3.25 font-extrabold text-secondary no-underline transition hover:-translate-y-0.5 hover:bg-transparent hover:text-primary"
            href="/about"
          >
            Learn more about us
          </Link>
        </div>

        <div
          className="grid min-h-107.5 place-items-center overflow-hidden rounded-4xl border border-primary/20 bg-linear-to-br from-primary/12 to-transparent shadow-[0_24px_60px_rgba(0,71,113,0.14)] max-md:min-h-80 max-sm:min-h-62.5 max-sm:rounded-3xl"
          role="img"
          aria-label="Members in action photo placeholder"
        >
          <span className="rounded-full border border-primary/20 bg-secondary px-4.5 py-2.5 font-bold">
            [Photo]
          </span>
        </div>
      </section>

      <section
        className="border-t border-primary/20 pt-18"
        aria-labelledby="activities-title"
      >
        <div className="mb-9 max-w-162.5">
          <p className="mb-3 text-[0.78rem] font-extrabold tracking-[0.14em] uppercase">
            Our community
          </p>
          <h2
            className="m-0 text-[clamp(2rem,5vw,4.2rem)] leading-[1.05] tracking-[-0.04em]"
            id="activities-title"
          >
            What we do
          </h2>
        </div>
        <div className="grid grid-cols-3 gap-4.5 max-md:grid-cols-1">
          <article className="min-h-65 rounded-3xl border border-primary/20 bg-secondary/88 p-7 even:bg-primary even:text-secondary max-md:min-h-0">
            <span className="mb-14.5 grid size-11 place-items-center rounded-full border border-current text-[0.78rem] font-extrabold max-md:mb-9">
              01
            </span>
            <h3 className="mb-2 text-[1.35rem] font-bold">[Activity 1]</h3>
            <p className="m-0 opacity-80">[Activity 1 description]</p>
          </article>
          <article className="min-h-65 rounded-3xl border border-primary/20 bg-secondary/88 p-7 even:bg-primary even:text-secondary max-md:min-h-0">
            <span className="mb-14.5 grid size-11 place-items-center rounded-full border border-current text-[0.78rem] font-extrabold max-md:mb-9">
              02
            </span>
            <h3 className="mb-2 text-[1.35rem] font-bold">[Activity 2]</h3>
            <p className="m-0 opacity-80">[Activity 2 description]</p>
          </article>
          <article className="min-h-65 rounded-3xl border border-primary/20 bg-secondary/88 p-7 even:bg-primary even:text-secondary max-md:min-h-0">
            <span className="mb-14.5 grid size-11 place-items-center rounded-full border border-current text-[0.78rem] font-extrabold max-md:mb-9">
              03
            </span>
            <h3 className="mb-2 text-[1.35rem] font-bold">[Activity 3]</h3>
            <p className="m-0 opacity-80">[Activity 3 description]</p>
          </article>
        </div>
      </section>
    </main>
  );
}
