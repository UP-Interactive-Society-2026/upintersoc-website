# Use Next.js with Tailwind CSS

The team plans to add a content management system (CMS) after version 1, so that officers can edit the site without code. We propose Next.js with Tailwind CSS, because one Next.js project can hold both the public site and the server features that a CMS needs, such as an editor login and draft previews.

## Considered options

- Astro: the first recommendation in the planning document. It sends less JavaScript to the browser by default, and it can also read content from a CMS. We prefer Next.js because the project is expected to grow past static pages.

## Consequences

- Version 1 has no CMS. Its text stays in the repository.
- Next.js sends more JavaScript than Astro. To meet the speed target, version 1 pages are static, and only parts that need interaction run code in the browser.
