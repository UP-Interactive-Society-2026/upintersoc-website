import ButtonLink from "@/components/ui/button-link";
import Container from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/section-heading";

export default function NotFound() {
  return (
    <Container
      as="main"
      className="grid min-h-[calc(100vh-84px)] items-center gap-8 py-16 md:grid-cols-2 md:gap-16"
    >
      <div>
        <Eyebrow>Lost in the network</Eyebrow>
        <h1 className="text-[clamp(2.8rem,8vw,6rem)] leading-[0.94] tracking-[-0.06em] text-primary">
          Page not found
        </h1>
        <p className="mt-6 mb-8 max-w-120 text-[1.1rem]">
          The address may be misspelled, or the page may have moved. Go back to
          the Home page to find what you need.
        </p>
        <ButtonLink href="/">Go to the Home page</ButtonLink>
      </div>

      <p
        className="order-first text-[clamp(7rem,22vw,16rem)] leading-[0.8] font-black text-teal/20 md:order-last md:text-right"
        aria-hidden="true"
      >
        404
      </p>
    </Container>
  );
}
