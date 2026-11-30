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

The quote page doesn't submit anywhere. It builds a prefilled WhatsApp message (or, as a fallback, an email to leanne@ecocleancymru.com) from what the customer types, and they send it themselves.
