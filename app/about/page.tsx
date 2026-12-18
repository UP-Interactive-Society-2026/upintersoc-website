export default function About() {
  return (
    <main className="mx-auto min-h-[calc(100vh-84px)] w-[calc(100%-40px)] max-w-295 py-18 pb-24 max-sm:w-[calc(100%-28px)] max-sm:pt-12">
      <section className="max-w-212.5 py-14 pb-18">
        <p className="mb-3 text-[0.78rem] font-extrabold tracking-[0.14em] uppercase">
          About UP Interactive Society
        </p>
        <h1 className="m-0 text-[clamp(3.2rem,8vw,7.5rem)] leading-[0.94] tracking-[-0.06em] max-sm:text-[3.25rem]">
          About
        </h1>
      </section>

      <div className="grid gap-18">
        <section className="rounded-4xl bg-primary p-[clamp(28px,5vw,64px)] text-secondary max-sm:rounded-3xl">
          <p className="mb-3 text-[0.78rem] font-extrabold tracking-[0.14em] uppercase">
            Who we are
          </p>
          <h2 className="m-0 text-[clamp(2rem,5vw,4.2rem)] leading-[1.05] tracking-[-0.04em]">
            [Who we are]
          </h2>
          <p className="mt-6 max-w-195 text-[1.1rem]">
            [Who we are description]
          </p>
        </section>

        <div className="grid grid-cols-2 gap-4.5 max-md:grid-cols-1">
          <section className="min-h-70 rounded-3xl border border-primary/20 bg-primary/8 p-[clamp(28px,4vw,48px)] max-sm:rounded-3xl">
            <p className="mb-3 text-[0.78rem] font-extrabold tracking-[0.14em] uppercase">
              Mission
            </p>
            <h2 className="m-0 text-[clamp(2rem,5vw,4.2rem)] leading-[1.05] tracking-[-0.04em]">
              [Mission]
            </h2>
          </section>
          <section className="min-h-70 rounded-3xl border border-primary/20 bg-primary/8 p-[clamp(28px,4vw,48px)] max-sm:rounded-3xl">
            <p className="mb-3 text-[0.78rem] font-extrabold tracking-[0.14em] uppercase">
              Vision
            </p>
            <h2 className="m-0 text-[clamp(2rem,5vw,4.2rem)] leading-[1.05] tracking-[-0.04em]">
              [Vision]
            </h2>
          </section>
        </div>

        <section
          className="border-t border-primary/20 pt-18 pb-6"
          aria-labelledby="values-title"
        >
          <div className="mb-9 max-w-162.5">
            <p className="mb-3 text-[0.78rem] font-extrabold tracking-[0.14em] uppercase">
              What guides us
            </p>
            <h2
              className="m-0 text-[clamp(2rem,5vw,4.2rem)] leading-[1.05] tracking-[-0.04em]"
              id="values-title"
            >
              Core values
            </h2>
          </div>
          <ul className="m-0 grid list-none grid-cols-3 gap-4.5 p-0 max-md:grid-cols-1">
            <li className="min-h-65 rounded-3xl border border-primary/20 bg-secondary/88 p-7 even:bg-primary even:text-secondary max-md:min-h-0">
              <span
                className="mb-14.5 grid size-11 place-items-center rounded-full border border-current text-[0.78rem] font-extrabold max-md:mb-9"
                aria-hidden="true"
              >
                01
              </span>
              <h3 className="mb-2 text-[1.35rem] font-bold">[Value 1]</h3>
              <p className="m-0 opacity-80">[Value 1 description]</p>
            </li>
            <li className="min-h-65 rounded-3xl border border-primary/20 bg-secondary/88 p-7 even:bg-primary even:text-secondary max-md:min-h-0">
              <span
                className="mb-14.5 grid size-11 place-items-center rounded-full border border-current text-[0.78rem] font-extrabold max-md:mb-9"
                aria-hidden="true"
              >
                02
              </span>
              <h3 className="mb-2 text-[1.35rem] font-bold">[Value 2]</h3>
              <p className="m-0 opacity-80">[Value 2 description]</p>
            </li>
            <li className="min-h-65 rounded-3xl border border-primary/20 bg-secondary/88 p-7 even:bg-primary even:text-secondary max-md:min-h-0">
              <span
                className="mb-14.5 grid size-11 place-items-center rounded-full border border-current text-[0.78rem] font-extrabold max-md:mb-9"
                aria-hidden="true"
              >
                03
              </span>
              <h3 className="mb-2 text-[1.35rem] font-bold">[Value 3]</h3>
              <p className="m-0 opacity-80">[Value 3 description]</p>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
