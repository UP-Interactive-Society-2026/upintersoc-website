# Conventions

## Stack

The proposed stack is Next.js with Tailwind CSS. The reasons are in [decision 0001](adr/0001-use-nextjs.md).

## Naming

| Style | Use it for | Example |
| --- | --- | --- |
| Camel case | Function names and global variables | `submitForm`, `formDetails` |
| Kebab case | CSS classes, paths, URLs, and page folders | `navbar-container`, `/our-projects` |
| Pascal case | File names, components, types, and interfaces | `NavBar`, `CoreValue` |
| Snake case | Object attributes, API payloads, and local variables | `attribute_1`, `temp_array` |
| Upper case with underscores | Fixed values that never change | `MAX_ITEMS` |

React, Next.js, and other libraries require some names. Use the required name, even if it breaks a rule in the table:

- React hooks start with `use`: `useMenu`.
- Next.js files keep their fixed names: `page.tsx`, `layout.tsx`, `not-found.tsx`.
- Library attributes keep their spelling: `className`, `onClick`.

## Folders

| Folder | Content |
| --- | --- |
| `app/` | Pages, layouts, and the 404 page |
| `components/` | Components that more than one page uses |
| `content/` | Page text, kept apart from the code so that a CMS can replace it later |
| `public/` | Photos, icons, and other static files |

## TypeScript

- Write all code in TypeScript.
- Use `const` by default. Use `let` only if the value changes. Never use `var`.
- Compare with `===` and `!==`.
- Do not use `any`. If you do not know the type, use `unknown`.
- Use named exports. Use a default export only where Next.js requires one, such as in `page.tsx`.

## React and Next.js

- Write function components, and give each component one job.
- Keep components on the server by default. Add `"use client"` only to a component that needs interaction.
- Use `next/image` for photos, `next/link` for links between pages, and `next/font` for fonts.
- Give each page its own title and description with the Next.js `metadata` export.

## Styles

- Use Tailwind CSS classes first. Write a custom class only if Tailwind cannot do it.
- Define the brand colors and fonts once in the Tailwind theme. Do not repeat color codes in components.
- Design for phones first, then add styles for larger screens.

## Accessibility

- Use a `<button>` for actions and a link for navigation. Do not use a `<div>` for either one.
- Give each photo an `alt` text. If a photo is only decoration, use `alt=""`.
- Make sure that every link and button works with the keyboard.

## Comments

- Explain why the code does something, not what it does.
- Remove unused code and `console.log` lines before you open a pull request.

## Tools

| Tool | Job |
| --- | --- |
| ESLint with `eslint-config-next` | Finds code mistakes and common Next.js problems |
| `eslint-plugin-jsx-a11y` | Finds accessibility mistakes |
| Prettier | Formats the code the same way for everyone |
