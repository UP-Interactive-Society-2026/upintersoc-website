import Image from "next/image";
import { Suspense } from "react";
import { NavigationMenu } from "@/components/layout/NavigationMenu";
import { PageLink } from "@/components/layout/PageLink";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export function NavigationBar() {
  return (
    <header className="sticky top-0 z-20 border-b border-primary/20 bg-secondary/94 text-primary backdrop-blur-xl">
      <Container
        as="nav"
        className="flex min-h-21 items-center justify-between gap-4"
        aria-label="Main navigation"
      >
        <PageLink
          className="inline-flex items-center gap-3 font-bold"
          href="/"
          aria-label="UP Interactive Society home"
        >
          <Image
            src={site.logo}
            alt=""
            width={44}
            height={44}
            className="size-11 shrink-0"
            loading="eager"
          />
          <span className="text-menu tracking-[0.02em]">{site.name}</span>
        </PageLink>

        {/* The menu reads the current address, which is not known in advance on
            a dynamic route. Without Suspense, the build of such a route fails. */}
        <Suspense>
          <NavigationMenu />
        </Suspense>
      </Container>
    </header>
  );
}
