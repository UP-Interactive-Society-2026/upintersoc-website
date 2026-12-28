import type { Metadata } from "next";
import {
  LuEye,
  LuHandshake,
  LuHeart,
  LuLightbulb,
  LuShieldCheck,
  LuTarget,
} from "react-icons/lu";
import CardSection from "@/components/ui/card-section";
import Container from "@/components/ui/container";
import Hero from "@/components/ui/hero";
import LogoEmblem from "@/components/ui/logo-emblem";
import PageIntroduction from "@/components/ui/page-introduction";
import { about } from "@/content/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "Read about the mission, vision, and core values of UP Interactive Society, the Computer Science student organization at UP Tacloban.",
};

const pillars = [
  { icon: LuTarget, title: "Mission", description: about.mission },
  { icon: LuEye, title: "Vision", description: about.vision },
];

const valueIcons = [LuLightbulb, LuHandshake, LuHeart, LuShieldCheck];

const values = about.values.map((value, index) => ({
  ...value,
  icon: valueIcons[index],
}));

export default function About() {
  return (
    <main>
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
          cards={values}
        />
      </Container>
    </main>
  );
}
