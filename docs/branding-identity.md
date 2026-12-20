# Branding Identity

This document defines the visual and verbal brand identity of the **UP Interactive Society (UP InterSoc)** website, derived from the current implementation in `app/`, `components/`, and `public/`.

## 1. Brand Overview

- **Full Name**: UP Interactive Society
- **Short Name / Wordmark**: UP InterSoc (styled `UP Intersoc` in the home hero)
- **Identity Statement**: The BS Computer Science student organization at UP Tacloban.
- **Primary Audience**: Prospective students, current students, and faculty members (`docs/v1.md`).

## 2. Logo & Mark

- **Asset**: `public/Intersoc Official Logo.png`
- **Placement**: Sticky navigation bar (`components/layout/navigation-bar.tsx`), rendered at `44×44` (`h-9.5 w-auto sm:h-11`) alongside the `UP Interactive Society` text label (label hidden below `sm` breakpoint).
- **Visual Composition**:
  - A deep navy (`#004771`-toned) hexagonal shield with an off-white segmented inner border.
  - A central Oblation-inspired silhouette reaching upward toward three linked circular nodes: `{ }` (software and code), a monitor (computing systems), and a hierarchy diagram (architecture and organization).
- **Accessibility Rule**: When paired with the adjacent organization name inside the home link (`aria-label="UP Interactive Society home"`), the logo image uses `alt=""` so screen readers do not announce it twice.

## 3. Color System

Tailwind's default color palette is disabled in `app/globals.css` (`--color-*: initial;` inside `@theme static`). Only the tokens below exist in the project.

### Primary Palette

| Token | Hex | Role in Current Site |
| --- | --- | --- |
| `--color-primary` (`primary`) | `#004771` | Main headings, sticky nav text, primary CTA fill/border, dark showcase cards, footer background, scrollbar thumb, default focus outline |
| `--color-blue` (`blue`) | `#006f93` | Hero subtitle, light-mode eyebrow labels, Mission and Vision card tint (`bg-blue/10`), hero geometric ring borders, scrollbar thumb hover |
| `--color-teal` (`teal`) | `#00989f` | Hero concentric ring glow (`8%` mix), decorative `404` numeral (`text-teal/20`) |
| `--color-green` (`green`) | `#00be94` | Secondary hero ring border and halo |
| `--color-lime` (`lime`) | `#8fdf7e` | Defined in `@theme static` (available for future positive/highlight accents; not yet applied in components) |

### Accent Palette

| Token | Hex | Role in Current Site |
| --- | --- | --- |
| `--color-accent` (`accent`) | `#f9f871` | High-contrast yellow used on `primary` dark surfaces: `SectionHeading` dark eyebrows, footer section headings, footer link hover state, and footer focus-visible outlines |
| `--color-amber` (`amber`) | `#e19f20` | Defined in `@theme static` (available for future warm accents; not yet applied in components) |
| `--color-brown` (`brown`) | `#8a7356` | Defined in `@theme static` (available for future neutral/warm accents; not yet applied in components) |

### Body & Surface Palette

| Token | Hex | Role in Current Site |
| --- | --- | --- |
| `--color-ink` (`ink`) | `#222222` | Default body text on light backgrounds |
| `--color-secondary` (`secondary`) | `#f3faff` | Page canvas background, translucent sticky navbar (`bg-secondary/94`), card background (`bg-secondary/88`), inverted text on `primary` surfaces, scrollbar track |

### Opacity & Border Treatments

- **Structural Borders (Light Surfaces)**: `border-primary/20` (`1px`) on the sticky navbar, hero bottom divider, `NumberedCard`, Mission/Vision cards, and About section divider.
- **Structural Borders (Dark Surfaces)**: `border-secondary/25` (`1px`) above the footer copyright line.
- **Hover Wash**: `hover:bg-primary/8` on navigation pill links.

## 4. Typography

Fonts are loaded via `next/font/google` in `app/layout.tsx` and bound to CSS variables in `app/globals.css`.

| Role | Font Family | CSS Variable | Weight & Treatment |
| --- | --- | --- | --- |
| Display & Headings (`h1`–`h3`) | **Red Hat Display** | `--font-red-hat-display` (`font-display`) | `700` (Bold); tight letter spacing (`-0.06em` on `h1`, `-0.04em` on `h2`) and compact line height (`0.94` on `h1`, `1.05` on `h2`) |
| Body & UI | **Inter** | `--font-inter` (`font-sans`) | Default body copy with `antialiased` rendering |

### Type Scale Patterns

- **Hero / Page `h1`**: `clamp(3.2rem, 8vw, 7.5rem)` (`max-sm:text-[3.25rem]` in `SectionHeading`; `clamp(2.8rem, 8vw, 6rem)` on the `404` page).
- **Section `h2`**: `clamp(2rem, 5vw, 4.2rem)`.
- **Card `h3`**: `1.35rem`, bold.
- **Mission / Vision**: Title at the section `h2` scale, centered, above a `1.1rem` content paragraph (no eyebrow).
- **Eyebrow Labels**: `0.78rem`, uppercase, `font-extrabold` (`tracking-[0.14em]`) in `SectionHeading`, and `font-bold` (`tracking-[0.12em]`) in footer section headings.
- **Lead / Intro Paragraphs**: `clamp(1.1rem, 2vw, 1.35rem)` on Home; `1.1rem` on About (including Mission and Vision content) and `404`.

## 5. Voice, Tone & Presence

- **Voice**: Direct, grounded, and accessible—plain language aimed at students and faculty without unnecessary jargon (e.g., *"Lost in the network"* on the `404` page, *"Learn more about us"* CTA).
- **Official Channels** (`components/layout/footer.tsx`):
  - **Location**: UP Tacloban
  - **Email**: `[Email address]` (placeholder pending final content)
  - **Facebook**: <https://www.facebook.com/upintersoc>
  - **Instagram**: <https://www.instagram.com/upintersoc>
  - **X**: <https://x.com/upintersoc>

## 6. Iconography

- **Library**: `react-icons`; Lucide (`react-icons/lu`) for UI icons and Font Awesome 6 (`react-icons/fa6`) for social brand marks.
- **Usage**: `NumberedCard` badges (`LuCode`, `LuUsers`, `LuTrophy` on Home; `LuLightbulb`, `LuHandshake`, `LuShieldCheck` on About), Mission and Vision cards (`LuTarget`, `LuEye`), footer contact and social links (`LuMail`, `LuMapPin`, `FaFacebookF`, `FaInstagram`, `FaXTwitter`), and buttons (`LuArrowRight`, `LuHouse`).
- **Treatment**: Decorative icons are `aria-hidden="true"`; icon-only links carry a visually hidden label.
