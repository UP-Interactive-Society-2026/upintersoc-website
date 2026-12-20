# Design Philosophy

This document captures the design principles behind the **UP Interactive Society (UP InterSoc)** website as implemented across `app/`, `components/`, and `docs/`.

## 1. Discipline Through Tokens

The design system enforces consistency in code before components are even written:

- **Locked Color Palette**: `app/globals.css` clears Tailwind's default palette (`--color-*: initial;`) so every color in the UI traces back to a named brand token (`primary`, `blue`, `teal`, `green`, `lime`, `accent`, `amber`, `brown`, `ink`, `secondary`).
- **Shared Primitives**: Layout width (`Container` with `max-w-295`), typographic hierarchy (`SectionHeading`, `Eyebrow`), and card patterns (`NumberedCard`) are centralized in `components/ui/`. The primary action primitive (`ButtonLink`) is used by the 404 page; the Home CTA currently mirrors its equivalent classes inline.
- **Code-First Prototyping**: Per `docs/v1.md`, Version 1 skips a separate static mockup phase and validates layout, spacing, and hierarchy directly in the browser with TypeScript and Tailwind CSS.

## 2. Technical Geometry Without Heavy Assets

Rather than relying on stock photography or heavy client-side graphics, the visual identity expresses Computer Science through lightweight CSS geometry:

- **Coordinate Grid**: The Home hero layers a subtle `48px × 48px` hairline grid (`rgba(0, 71, 113, 0.055)`) over `secondary` (`#f3faff`), anchoring the page in an engineering and systems aesthetic.
- **Concentric Rings**: Decorative `pointer-events-none` circular rings (`blue`, `teal`, `green` box-shadow halos) create depth and motion-like focal energy on the hero while staying purely CSS-driven and hidden from assistive technology (`aria-hidden="true"`).
- **Line Icons**: Icons come from `react-icons` (Lucide `Lu*` set, plus `Fa6` for social brands) and are always decorative (`aria-hidden="true"`), appearing in `NumberedCard` badges, Mission and Vision cards, footer contact details, and buttons.
- **Fluid Typographic Scale**: Headings scale smoothly via `clamp()` instead of relying solely on stepped breakpoints, preserving editorial punch on both mobile and desktop screens.

## 3. Polarity & Rhythmic Contrast

Pages avoid monotony by alternating light and dark surface polarities with clear contrast rules:

- **Cool Canvas, Deep Anchor**: Most reading surfaces sit on `secondary` (`#f3faff`) with `ink` (`#222222`) body text and `primary` (`#004771`) headings—softer than pure white, cooler than generic gray.
- **Dual-Tone Components**: `SectionHeading` and `Eyebrow` support `light` (`blue` eyebrow + `primary` heading) and `dark` (`accent` `#f9f871` eyebrow + `secondary` `#f3faff` heading) modes.
- **Alternating Card Cadence**: `NumberedCard` uses `even:bg-primary even:text-secondary` to create visual rhythm across 3-column grids (`What we do`, `Core values`) without introducing extra color noise.
- **Centered Icon Cards**: `NumberedCard` content is center-aligned: a large circular icon badge (`size-24`, `bg-primary/10`; `bg-secondary/15` on even cards) sits above the bold title and muted description. Mission and Vision cards share the centered alignment, with the title (`h2` scale) larger than its content paragraph.
- **Intentional Accent Restraint**: High-luminance `accent` (`#f9f871`) is reserved for dark `primary` backgrounds (dark section eyebrows, footer headings, footer hover and focus states), where it achieves strong contrast.

## 4. Soft Containers, Crisp Hairlines

Elevation comes from surface color, border hairlines, and generous radii rather than drop shadows:

- **Border-First Separation**: Sections, cards, and sticky bars rely on subtle `1px` borders (`border-primary/20` on light, `border-secondary/25` on dark) for clean structural boundaries.
- **Pill & Large-Radius Forms**: Interactive targets (`ButtonLink`, navbar links, icon badges) use `rounded-full`; content cards and feature panels use `rounded-xl`.
- **Restrained Motion**: Hover states remain crisp and functional—primary pill buttons invert fill/text with a slight `-translate-y-0.5` lift, and view transitions are explicitly disabled (`animation: none !important`) to keep navigation immediate.

## 5. Mobile-First, Server-First & Accessible

Every visual choice is paired with performance and usability constraints from `docs/conventions.md` and `docs/v1.md`:

- **Mobile-First Layouts**: Grids start as single-column (`grid-cols-1`) with tighter horizontal gutters (`calc(100% - 28px)`) and expand cleanly at `sm` and `md` breakpoints (`md:grid-cols-2`, `md:grid-cols-3`).
- **Keyboard & Screen Reader Parity**:
  - Distinct `:focus-visible` outlines (`3px solid` with `4px` offset) switch from `primary` on light surfaces to `accent` inside the dark `footer`.
  - Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`, `address`) and proper heading order (`h1` → `h2` → `h3`) preserve document structure.
  - Decorative elements (hero rings, icon badges, oversized `404` numeral, logo beside visible wordmark) are marked `aria-hidden="true"` or `alt=""`.
- **Minimal Client JavaScript**: Pages and UI components remain Server Components by default; browser-only behavior (`ScrollToTop`) is isolated into a small `"use client"` leaf component.
