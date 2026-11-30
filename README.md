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

## Photo credits

Real job photos in `src/assets/real-photos/` are Leanne's own. The atmosphere photos in `src/assets/stock/` are from [Unsplash](https://unsplash.com) under the [Unsplash Licence](https://unsplash.com/license) (free to use, no permission needed). They are not ECOclean jobs.

| File | Used on | Photo | Photographer |
| --- | --- | --- | --- |
| `hero-kitchen.jpg` | Home page header | [Cloth on a kitchen counter](https://unsplash.com/photos/6Z629mOWRYo) | Juan Pablo ([@who0ne](https://unsplash.com/@who0ne)) |
| `eco-flatlay.jpg` | Services page header | [Refillable cleaning products](https://unsplash.com/photos/E4Q54KMPbNo) | everdrop GmbH ([@everdrop](https://unsplash.com/@everdrop)) |
| `holiday-let.jpg` | Homes & holiday lets tile | [Made-up bed with towels](https://unsplash.com/photos/7DxE4fiZYeU) | Fred Kleber ([@flaken](https://unsplash.com/@flaken)) |
| `building-site.jpg` | Business & construction tile | [Building site](https://unsplash.com/photos/v1w01horU3Y) | d c ([@dayooo](https://unsplash.com/@dayooo)) |
