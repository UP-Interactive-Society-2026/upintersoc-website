import Container from "@/components/ui/container";
import NumberedCard from "@/components/ui/numbered-card";
import SectionHeading from "@/components/ui/section-heading";

const pillars = [
  { eyebrow: "Mission", title: "[Mission]", className: "bg-blue/10" },
  { eyebrow: "Vision", title: "[Vision]", className: "bg-green/15" },
];

const values = [
  { title: "[Value 1]", description: "[Value 1 description]" },
  { title: "[Value 2]", description: "[Value 2 description]" },
  { title: "[Value 3]", description: "[Value 3 description]" },
];

export default function About() {
  return (
    <Container
      as="main"
      className="min-h-[calc(100vh-84px)] pt-12 pb-24 sm:pt-18"
    >
      <section className="max-w-212.5 pt-14 pb-18">
        <SectionHeading
          as="h1"
          eyebrow="About UP Interactive Society"
          title="About"
        />
      </section>

      <div className="grid gap-18">
        <section className="rounded-3xl bg-primary p-[clamp(28px,5vw,64px)] text-secondary sm:rounded-4xl">
          <SectionHeading
            tone="dark"
            eyebrow="Who we are"
            title="[Who we are]"
          />
          <p className="mt-6 max-w-195 text-[1.1rem]">
            [Who we are description]
          </p>
        </section>

        <div className="grid grid-cols-1 gap-4.5 md:grid-cols-2">
          {pillars.map(({ eyebrow, title, className }) => (
            <section
              key={eyebrow}
              className={`min-h-70 rounded-3xl border border-primary/20 p-[clamp(28px,4vw,48px)] ${className}`}
            >
              <SectionHeading eyebrow={eyebrow} title={title} />
            </section>
          ))}
        </div>

        <section
          className="border-t border-primary/20 pt-18 pb-6"
          aria-labelledby="values-title"
        >
          <div className="mb-9 max-w-162.5">
            <SectionHeading
              eyebrow="What guides us"
              title="Core values"
              id="values-title"
            />
          </div>
          <ul className="grid grid-cols-1 gap-4.5 md:grid-cols-3">
            {values.map(({ title, description }, index) => (
              <NumberedCard
                as="li"
                key={title}
                number={index + 1}
                title={title}
                description={description}
              />
            ))}
          </ul>
        </section>
      </div>
    </Container>
  );
}
