import { LuArrowRight } from "react-icons/lu";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CardSection } from "@/components/ui/CardSection";
import { Container } from "@/components/ui/Container";
import { Hero } from "@/components/ui/Hero";
import { PageIntroduction } from "@/components/ui/PageIntroduction";
import { SectionBands } from "@/components/ui/SectionBands";
import { home } from "@/content/home";

export default function Home() {
  return (
    <main id="main-content">
      <Hero full_height>
        <PageIntroduction
          title={home.headline}
          introduction={home.introduction}
        >
          <ButtonLink href="/about" className="group">
            Learn more about us
            <LuArrowRight
              aria-hidden="true"
              className="size-5 transition-transform group-hover:translate-x-0.5"
            />
          </ButtonLink>
        </PageIntroduction>
      </Hero>

      {/* Give each new section its own <Container>, because SectionBands
        alternates the background per direct child. Leave out background and
        vertical padding, which the band already sets. Use a unique id, so that
        screen readers can match each section to its title. */}
      <SectionBands>
        <Container>
          <CardSection
            id="activities-title"
            eyebrow="Our organization"
            title="What we do"
            columns={3}
            cards={home.activities}
          />
        </Container>
      </SectionBands>
    </main>
  );
}
