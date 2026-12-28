import { LuArrowRight, LuCode, LuGlobe, LuUsers } from "react-icons/lu";
import ButtonLink from "@/components/ui/button-link";
import CardSection from "@/components/ui/card-section";
import Container from "@/components/ui/container";
import Hero from "@/components/ui/hero";
import PageIntroduction from "@/components/ui/page-introduction";
import { home } from "@/content/home";

const activityIcons = [LuCode, LuUsers, LuGlobe];

const activities = home.activities.map((activity, index) => ({
  ...activity,
  icon: activityIcons[index],
}));

export default function Home() {
  return (
    <main>
      <Hero fullHeight>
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
          cards={activities}
        />
      </Container>
    </main>
  );
}
