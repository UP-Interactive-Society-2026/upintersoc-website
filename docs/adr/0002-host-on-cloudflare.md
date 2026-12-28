# Host the site on Cloudflare Workers

We host the site on the free plan of Cloudflare Workers. The OpenNext adapter (`@opennextjs/cloudflare`) converts the Next.js build into a form that Cloudflare can run. This replaces the earlier plan to use Vercel.

## Considered options

- Vercel: it runs Next.js without an adapter. Its free Hobby plan has no team features, so one account owns the project.
- vinext: the tool that the Cloudflare guide recommends. It is still in beta.

## Consequences

- An organization email must own the Cloudflare account, so that access survives when officers change.
- The adapter does not fully support Cache Components, so `cacheComponents` is off.
- Cloudflare Images can cost money, so image resizing is off. Resize large photos before you add them to `public/`.
- The adapter supports only some Next.js versions. Before you update Next.js, read the supported versions of the adapter.
- The free plan allows 100,000 requests each day and 10 milliseconds of processing for each request.
