import Link from "next/link";
import type { CSSProperties } from "react";
import { LuArrowRight, LuCode, LuTrophy, LuUsers } from "react-icons/lu";
import Container from "@/components/ui/container";
import NumberedCard from "@/components/ui/numbered-card";
import SectionHeading from "@/components/ui/section-heading";

const heroBackgroundStyle: CSSProperties = {
  backgroundColor: "var(--color-secondary)",
  backgroundImage:
    "linear-gradient(rgba(0, 71, 113, 0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 71, 113, 0.055) 1px, transparent 1px)",
  backgroundSize: "48px 48px",
};

const heroRingStyle: CSSProperties = {
  position: "absolute",
  aspectRatio: "1",
  border: "1px solid color-mix(in srgb, var(--color-blue) 35%, transparent)",
  borderRadius: "9999px",
  pointerEvents: "none",
};

const heroRingBeforeStyle: CSSProperties = {
  ...heroRingStyle,
  top: "50%",
  right: "-12%",
  width: "min(48rem, 80vw)",
  transform: "translateY(-50%)",
  boxShadow:
    "0 0 0 48px color-mix(in srgb, var(--color-teal) 8%, transparent), 0 0 0 96px color-mix(in srgb, var(--color-green) 10%, transparent)",
};

const heroRingAfterStyle: CSSProperties = {
  ...heroRingStyle,
  right: "25%",
  bottom: "-35%",
  width: "24rem",
  border: "1px solid color-mix(in srgb, var(--color-green) 45%, transparent)",
  boxShadow:
    "0 0 0 36px color-mix(in srgb, var(--color-green) 8%, transparent)",
};

const activities = [
  {
    icon: LuCode,
    title: "[Activity 1]",
    description: "[Activity 1 description]",
  },
  {
    icon: LuUsers,
    title: "[Activity 2]",
    description: "[Activity 2 description]",
  },
  {
    icon: LuTrophy,
    title: "[Activity 3]",
    description: "[Activity 3 description]",
  },
];

export default function Home() {
  return (
    <main className="min-h-[calc(100vh-84px)] w-full pb-24">
      <section
        className="relative isolate w-full overflow-hidden border-b border-primary/20"
        style={heroBackgroundStyle}
      >
        <div aria-hidden="true" style={heroRingBeforeStyle} />
        <div aria-hidden="true" style={heroRingAfterStyle} />
        <div className="relative z-10 mx-auto flex h-[calc(100svh-84px)] w-[calc(100%-40px)] max-w-295 flex-col justify-center max-sm:w-[calc(100%-28px)]">
          <h1 className="text-[clamp(3.2rem,8vw,7.5rem)] leading-[0.94] tracking-[-0.06em] text-primary">
            UP Intersoc
          </h1>
          <p className="mt-7 mb-8 max-w-152.5 text-[clamp(1.1rem,2vw,1.35rem)] text-blue">
            UP Interactive Society is the Computer Science student organization
            at UP Tacloban.
          </p>
          <Link
            href="/about"
            className="group inline-flex min-h-12.5 w-fit items-center justify-center gap-2 rounded-full border-2 border-primary bg-primary px-5.5 py-3.25 font-extrabold text-secondary no-underline transition hover:-translate-y-0.5 hover:bg-transparent hover:text-primary"
          >
            Learn more about us
            <LuArrowRight
              aria-hidden="true"
              className="size-5 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </section>

      <Container
        as="section"
        className="pt-18"
        aria-labelledby="activities-title"
      >
        <div className="mb-9 max-w-162.5">
          <SectionHeading
            eyebrow="Our organization"
            title="What we do"
            id="activities-title"
          />
        </div>
        <div className="grid grid-cols-1 gap-4.5 md:grid-cols-3">
          {activities.map(({ icon, title, description }, index) => (
            <NumberedCard
              key={title}
              number={index + 1}
              icon={icon}
              title={title}
              description={description}
            />
          ))}
        </div>
      </Container>
    </main>
  );
}
