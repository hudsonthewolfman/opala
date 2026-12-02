# ʻŌpala Art

The opalaart.com site, built with Astro and Svelte, reading the portfolio, shop and contact
form from Wix and hosted on Wix.

## Before you start

- Node 24.22.1 or newer (`nvm use` picks it up from `.nvmrc`).
- `npm install`

## Everyday commands

| Command | What it does |
| --- | --- |
| `npm run dev:local` | Runs the site at http://localhost:4321 without a Wix login. |
| `npx wix login` | Logs this computer in to your Wix account (once). |
| `npx wix env pull` | Downloads the project's Wix settings into `.env.local` (once, after login). |
| `npm run dev` | Runs the site through Wix's tooling. |
| `npm run check` | Type-checks the pages and components. |
| `npm run build` | Builds the site for Wix hosting. |
| `npm run preview` | Uploads a private preview to Wix and prints its link. |
| `npm run release` | Publishes the site. |

## Where things are

- `src/pages/` — one file per URL. Each loads its data from Wix and handles its own form posts.
- `src/views/` — the design of each page, as Svelte components.
- `src/lib/components/` — shared pieces (header, footer, images, the wave animation).
- `src/lib/server/` — the calls to Wix: portfolio, store, cart, checkout and the contact form.
- `src/lib/content/` — wording and images that are not stored in Wix, plus a saved copy of the
  portfolio and product that is shown if Wix cannot be reached.
- `src/lib/config.ts` — which Wix site the pages read from.

## Editing content

Projects, the product, its prices and options are edited in the Wix dashboard and appear on the
site within about a minute. The contact form posts into the Wix form named in `src/lib/config.ts`.
