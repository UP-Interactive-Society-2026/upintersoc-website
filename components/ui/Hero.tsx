import type { CSSProperties, ReactNode } from "react";
import { Container } from "@/components/ui/Container";

const heroBackgroundStyle: CSSProperties = {
  backgroundColor: "var(--color-secondary)",
  backgroundImage:
    "linear-gradient(color-mix(in srgb, var(--color-primary) 5.5%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--color-primary) 5.5%, transparent) 1px, transparent 1px)",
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

type HeroProps = {
  full_height?: boolean;
  children: ReactNode;
};

export function Hero({ full_height = false, children }: HeroProps) {
  const height = full_height ? "min-h-[calc(100svh-var(--menu-height))]" : "";

  return (
    <section
      className="relative isolate overflow-hidden border-b border-primary/20"
      style={heroBackgroundStyle}
    >
      {/* On a short hero, these rings would cross the text */}
      {full_height && (
        <>
          <div aria-hidden="true" style={heroRingBeforeStyle} />
          <div aria-hidden="true" style={heroRingAfterStyle} />
        </>
      )}
      <Container
        className={`relative z-10 flex flex-col justify-center py-section ${height}`}
      >
        {children}
      </Container>
    </section>
  );
}
