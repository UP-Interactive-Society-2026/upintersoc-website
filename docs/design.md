# Design

This file is the only place for the design decisions of [Version 1](v1.md). To change a decision, open a pull request that edits this file. The `prototype` branch shows them in code. We use the Tailwind sizes, so this file lists only the choices that Tailwind does not make.

## Layout

Each page has the menu at the top and the Contact footer at the bottom. The content is at most 1180 pixels wide.

| Page | Blocks, in order |
| --- | --- |
| Home | Headline, introduction, and main button on a full-height hero, then What we do as three cards |
| About | Who we are as the page title with its introduction and the logo on a short hero, Mission and vision as two cards, then Core values as four cards |
| 404 | Message and a button to Home, with a decorative "404" |

Every page starts with the same page introduction: an optional small label, the page title, the introduction text, and an optional button. A page has only one page title. Do not put a second large title directly below it.

On About, the logo sits in the center of a ring, to the right of the introduction. The outer edge of the ring lines up with the right edge of the cards below, so the space on the left and right of the hero is equal. The logo and its ring show only when the screen is 1024 pixels or wider, because smaller screens have no space for them.

Every group of cards has the same parts: a small label, a section title, and the cards. All cards use the same component, so their icon, title, text, and padding always match.

On phones, all cards stack in one column. Mission, Vision, and the What we do cards stay in one column until the screen is 1024 pixels wide, because narrow columns break the text into many short lines. Core values has shorter text, so it changes to two columns at 640 pixels and four at 1024 pixels.

### Spacing

Use the same space for the same relationship on every page.

| Place | Space | Class |
| --- | --- | --- |
| Around and between sections, and inside the footer | 56 to 72 pixels | `py-section` or `gap-section` |
| Section title to its cards | 36 pixels | `mt-9` |
| Title to introduction text | 24 pixels | `mt-6` |
| Introduction text to button | 32 pixels | `mt-8` |
| Between cards | 18 pixels | `gap-4.5` |

Introduction text is at most 608 pixels wide (`max-w-lead`). In a What we do or Core values list, all cards have the same height.

### Home photo

The Home photo is not in the prototype. Its place and style are still open in [#11](https://github.com/UP-Interactive-Society-2026/upintersoc-website/issues/11).

## Colors

The contrast column compares each color with the page background, `#F3FAFF`. Normal text needs at least 4.5 to 1.

| Name | Code | Purpose | Contrast |
| --- | --- | --- | --- |
| Primary | `#004771` | Headings, menu, buttons, dark cards, and footer background | 9.31 |
| Blue | `#006F93` | Introduction text and small labels | 5.39 |
| Teal | `#00989F` | Decoration only | 3.33 |
| Green | `#00BE94` | Decoration only | 2.27 |
| Lime | `#8FDF7E` | Decoration only | 1.53 |
| Accent | `#F9F871` | Keyboard focus outline on the footer | 1.07 |
| Amber | `#E19F20` | Reserved for decoration, not used yet | 2.17 |
| Brown | `#8A7356` | Reserved for decoration, not used yet | 4.27 |
| Ink | `#222222` | Body text | 15.10 |
| Secondary | `#F3FAFF` | Page background, and text on Primary | Not applicable |

On a light background, use only Primary, Blue, or Ink for text. On Primary, use Secondary for text (9.31 to 1).

## Fonts

| Font | Purpose | Weights |
| --- | --- | --- |
| [Red Hat Display](https://fonts.google.com/specimen/Red+Hat+Display) | Headings | 700 |
| [Inter](https://fonts.google.com/specimen/Inter) | Body text, menu, buttons, and labels | 400, 700, and 800 |

The decorative "404" also uses Inter at weight 900 and has its own size.

### Text sizes

`app/globals.css` defines every size in these tables except body text, so do not write other sizes for headings or paragraphs in a component.

Each heading level is clearly smaller than the one above it.

| Heading | Class | Phone to desktop |
| --- | --- | --- |
| Page title | `text-title` | 40 to 56 pixels |
| Section title | `text-section` | 30 to 40 pixels |
| Card title, and the name in the footer | `text-card` | 24 pixels |

A paragraph never uses a heading class. The largest paragraph is always smaller than a card title.

| Other text | Class | Phone to desktop |
| --- | --- | --- |
| Introduction: the text under a page title | `text-lead` | 18 to 20 pixels |
| Body text, such as the text in cards | Tailwind default | 16 pixels |
| Menu links and the name in the menu | `text-menu` | 15 pixels |
| Small labels, footer labels, and the copyright line | `text-label` | 13 pixels |

Headings and card text use balanced lines, so that no single word sits alone on the last line.

## Icons

- Use [Lucide](https://lucide.dev) for all icons except social media logos. Example: a handshake for a core value.
- Use [Font Awesome 6](https://fontawesome.com) for social media logos, because Lucide is not a source for brand logos. Example: the Facebook logo.
- Import both sets from the `react-icons` package.
- Hide decorative icons from screen readers. If a link has only an icon, give the link a hidden text label.

## Phone menu

When the screen is narrower than 768 pixels, a menu button with three lines replaces the links. The button opens a panel below the menu with Home, About, and Contact, one per row. On wider screens, the three links are always visible.

- The logo is 44 pixels, and the name stays next to it, at every screen size. The menu is always 84 pixels high.
- While the panel is open, the button shows an X.
- The panel closes when the visitor selects a link, presses Escape, or selects anything outside it. Escape also moves the keyboard focus back to the button.
- The link of the current page has a light Primary tint.
- We wrote the menu ourselves. A component library is not necessary for three links.

## Components

| Part | Normal | Hover |
| --- | --- | --- |
| Button | Primary fill, Secondary text, fully rounded, 2 pixel border | Transparent fill, Primary text, moves up 2 pixels |
| Menu link | Bold Primary text, fully rounded | Light Primary tint |
| Menu button | 44 pixel circle with a 24 pixel Primary icon | Light Primary tint |
| Card | 12 pixel corners, 1 pixel border in Primary at 20%, centered text, and an icon in a 64 pixel circle | No change |
| Footer text link | Secondary text at 80% | Secondary text at 100% |
| Social media link | 44 pixel circle with a thin border | Brighter border and icon |

- Every second card in a list has a Primary background with Secondary text.
- Cards have 28 pixels of space inside and 18 pixels between them.
- Do not use shadows for depth. Use borders and background colors.
- Keyboard focus shows a 3 pixel outline with a 4 pixel gap. The outline is Primary on light backgrounds and Accent on the footer.

## Keyboard

The first press of Tab on each page shows a "Skip to main content" link in the top left corner. It moves past the menu to the content.

## Background and motion

- The hero on Home and About has a thin 48 pixel grid. Home has a large ring in Blue, Teal, and Green, and a smaller ring. About has one ring in the same colors around the logo. CSS draws the grid and the rings, so they need no image files.
- Hide decorative shapes from screen readers.
- Use motion only for small hover changes. Pages change instantly, with no transition.
- If a visitor asks their device for less motion, do not play looping animation or smooth scrolling.

## Voice

Write in a direct and friendly way for students and faculty members. Use plain words and avoid jargon. Example: "Learn more about us".

## Still open

- [#4](https://github.com/UP-Interactive-Society-2026/upintersoc-website/issues/4): the original logo file
- [#5](https://github.com/UP-Interactive-Society-2026/upintersoc-website/issues/5): three words that describe our style
- [#8](https://github.com/UP-Interactive-Society-2026/upintersoc-website/issues/8): the logo version for each place
- [#11](https://github.com/UP-Interactive-Society-2026/upintersoc-website/issues/11): the photo style
- Approval of the text on Home and About, and official core values
