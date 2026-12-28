import type { Metadata } from "next";
import { LuHouse } from "react-icons/lu";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { PageIntroduction } from "@/components/ui/PageIntroduction";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist. Go back to the Home page.",
};

// Empty dashed pages scattered around: pages that were not found
const pages = [
  { x: 590, y: 110, rotate: -12, scale: 0.9, className: "text-blue/30" },
  { x: 770, y: 130, rotate: 8, scale: 0.7, className: "text-green/45" },
  { x: 1120, y: 95, rotate: 10, scale: 0.8, className: "text-blue/30" },
  {
    x: 1100,
    y: 380,
    rotate: -8,
    scale: 1,
    className: "text-green/50",
    missing: true,
  },
  {
    x: 640,
    y: 470,
    rotate: 10,
    scale: 1.1,
    className: "text-blue/30",
    missing: true,
  },
  { x: 830, y: 510, rotate: -10, scale: 0.9, className: "text-green/45" },
  {
    x: 980,
    y: 515,
    rotate: 14,
    scale: 0.8,
    className: "text-blue/30",
    missing: true,
  },
  { x: 1100, y: 500, rotate: -6, scale: 0.9, className: "text-blue/30" },
];

function QuestionMark() {
  return (
    <>
      <path
        d="M-11 -9 C-11 -24 11 -24 11 -9 C11 1 0 3 0 13"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cy="25" r="2.8" fill="currentColor" />
    </>
  );
}

function MissingPage({
  x,
  y,
  rotate,
  scale,
  className,
  missing,
}: (typeof pages)[number]) {
  return (
    <g
      className={className}
      transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}
    >
      <path
        d="M0 0 H44 L60 16 V80 H0 Z M44 0 V16 H60"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="5 5"
        strokeLinejoin="round"
      />
      {missing && (
        <g transform="translate(30 46)">
          <QuestionMark />
        </g>
      )}
    </g>
  );
}

function NotFoundBackground() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMaxYMid slice"
      className="pointer-events-none absolute inset-0 -z-10 size-full opacity-60 md:opacity-100 md:mask-[linear-gradient(to_right,transparent,black_55%)]"
    >
      {pages.map((page) => (
        <MissingPage key={`${page.x}-${page.y}`} {...page} />
      ))}

      {/* Magnifying glass searching for a page that is not there */}
      <g className="text-blue/35">
        <circle
          cx="1010"
          cy="190"
          r="70"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
        />
        <line
          x1="1060"
          y1="240"
          x2="1125"
          y2="305"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
        />
      </g>
      <g
        className="text-teal/50 motion-safe:animate-pulse"
        transform="translate(1010 190) scale(1.5)"
      >
        <QuestionMark />
      </g>
    </svg>
  );
}

export default function NotFound() {
  return (
    <main id="main-content" className="relative isolate overflow-hidden">
      <NotFoundBackground />
      <Container className="grid min-h-[calc(100svh-var(--menu-height))] items-center gap-8 py-section md:grid-cols-2 md:gap-16">
        <PageIntroduction
          eyebrow="Lost in the network"
          title="Page not found"
          introduction="The address may be misspelled, or the page may have moved. Go back to the Home page to find what you need."
        >
          <ButtonLink href="/">
            <LuHouse aria-hidden="true" className="size-5" />
            Go to the Home page
          </ButtonLink>
        </PageIntroduction>

        <p
          className="order-first text-[clamp(7rem,22vw,16rem)] leading-[0.8] font-black text-teal/20 md:order-last md:text-right"
          aria-hidden="true"
        >
          404
        </p>
      </Container>
    </main>
  );
}
