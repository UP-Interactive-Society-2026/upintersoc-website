import ButtonLink from "@/components/ui/button-link";
import Container from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/section-heading";

export default function NotFound() {
  return (
    <Container
      as="main"
      className="grid min-h-[calc(100vh-84px)] place-items-center pt-12 pb-24 sm:pt-18"
    >
      <section className="max-w-190 rounded-3xl border border-primary/20 bg-primary/8 p-[clamp(32px,7vw,80px)] text-center sm:rounded-4xl">
        <p
          className="text-[clamp(6rem,20vw,12rem)] leading-[0.8] font-black text-primary/20"
          aria-hidden="true"
        >
          404
        </p>
        <Eyebrow>Lost in the network</Eyebrow>
        <h1 className="mt-6 text-[clamp(2.8rem,8vw,6rem)] leading-[0.94] tracking-[-0.06em]">
          Page not found
        </h1>
        <p className="mt-6 mb-8 text-[1.1rem]">This page does not exist.</p>
        <ButtonLink href="/">Go to the Home page</ButtonLink>
      </section>
    </Container>
  );
}
