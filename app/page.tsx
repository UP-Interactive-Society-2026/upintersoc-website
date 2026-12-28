import { LuArrowRight } from "react-icons/lu";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CardSection } from "@/components/ui/CardSection";
import { Container } from "@/components/ui/Container";
import { Hero } from "@/components/ui/Hero";
import { PageIntroduction } from "@/components/ui/PageIntroduction";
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

      <Container className="py-section">
        <CardSection
          id="activities-title"
          eyebrow="Our organization"
          title="What we do"
          columns={3}
          cards={home.activities}
        />
      </Container>
    </main>
  );
}
