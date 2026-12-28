import type { Metadata } from "next";
import type { CardProps } from "@/components/ui/Card";
import { CardSection } from "@/components/ui/CardSection";
import { Container } from "@/components/ui/Container";
import { Hero } from "@/components/ui/Hero";
import { LogoEmblem } from "@/components/ui/LogoEmblem";
import { PageIntroduction } from "@/components/ui/PageIntroduction";
import { about } from "@/content/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "Read about the mission, vision, and core values of UP Interactive Society, the Computer Science student organization at UP Tacloban.",
};

const pillars: CardProps[] = [
  { icon: "target", title: "Mission", description: about.mission },
  { icon: "eye", title: "Vision", description: about.vision },
];

export default function About() {
  return (
    <main id="main-content">
      <Hero>
        <div className="flex items-center justify-between lg:gap-24">
          <PageIntroduction
            eyebrow="About UP Interactive Society"
            title="Who we are"
            introduction={about.introduction}
          />
          <LogoEmblem className="hidden lg:grid" />
        </div>
      </Hero>

      <Container className="grid gap-section py-section">
        <CardSection
          id="purpose-title"
          eyebrow="Our purpose"
          title="Mission and vision"
          columns={2}
          cards={pillars}
        />
        <CardSection
          id="values-title"
          eyebrow="What guides us"
          title="Core values"
          columns={4}
          cards={about.values}
        />
      </Container>
    </main>
  );
}
