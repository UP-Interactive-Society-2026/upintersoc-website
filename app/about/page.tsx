import {
  LuEye,
  LuHandshake,
  LuLightbulb,
  LuShieldCheck,
  LuTarget,
} from "react-icons/lu";
import Container from "@/components/ui/container";
import NumberedCard from "@/components/ui/numbered-card";
import SectionHeading from "@/components/ui/section-heading";

const pillars = [
  {
    icon: LuTarget,
    title: "Mission",
    description: "[Mission]",
    className: "bg-blue/10",
  },
  {
    icon: LuEye,
    title: "Vision",
    description: "[Vision]",
    className: "bg-blue/10",
  },
];

const values = [
  {
    icon: LuLightbulb,
    title: "[Value 1]",
    description: "[Value 1 description]",
  },
  {
    icon: LuHandshake,
    title: "[Value 2]",
    description: "[Value 2 description]",
  },
  {
    icon: LuShieldCheck,
    title: "[Value 3]",
    description: "[Value 3 description]",
  },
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
        <section>
          <SectionHeading eyebrow="Who we are" title="[Who we are]" />
          <p className="mt-6 max-w-195 text-[1.1rem]">
            [Who we are description]
          </p>
        </section>

        <div className="grid grid-cols-1 gap-4.5 md:grid-cols-2">
          {pillars.map(({ icon: Icon, title, description, className }) => (
            <section
              key={title}
              className={`min-h-70 rounded-xl border border-primary/20 p-[clamp(28px,4vw,48px)] text-center ${className}`}
            >
              <span
                className="mx-auto mb-6 grid size-11 place-items-center rounded-full bg-primary text-secondary"
                aria-hidden="true"
              >
                <Icon className="size-5" />
              </span>
              <h2 className="text-[clamp(2rem,5vw,4.2rem)] leading-[1.05] tracking-[-0.04em] text-primary">
                {title}
              </h2>
              <p className="mt-4 text-[1.1rem]">{description}</p>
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
            {values.map(({ icon, title, description }, index) => (
              <NumberedCard
                as="li"
                key={title}
                number={index + 1}
                icon={icon}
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
