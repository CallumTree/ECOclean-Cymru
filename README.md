# ECOclean Cymru

Website for ECOclean Cymru (ECC Cleaning Services Ltd), cleaning across Pembrokeshire.

Built with Vite, React, TypeScript and Tailwind CSS. Hosted on Cloudflare (Workers static assets, see `wrangler.jsonc`).

## Develop

```sh
bun install
bun run dev
```

## Build

```sh
bun run build
```

The build also writes one HTML file per page (e.g. `dist/quote.html`) with that page's title, canonical and social tags. Page titles and descriptions live in `src/lib/seo.ts`, services in `src/lib/services.ts`, and contact and company details in `src/lib/constants.ts`.

Quote-form enquiries are delivered by Web3Forms (free plan, no attachments).
