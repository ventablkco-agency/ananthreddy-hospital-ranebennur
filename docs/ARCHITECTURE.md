# Website architecture

## Rendering and runtime

- Astro static output; server-side rendering is not enabled.
- Tailwind CSS v4 through the official Vite plugin.
- TypeScript strictest configuration.
- Vanilla browser interactions in Astro components only where needed.
- No React, database, CMS, form backend, animation framework or server adapter has been added.

## Source layout

- `src/pages/` — file-based routes.
- `src/layouts/` — shared document shells and metadata.
- `src/components/` — reusable accessible interface components.
- `src/styles/global.css` — Tailwind entry and global design-token import.
- `design-system/brand-tokens.css` — canonical colour and typography tokens.
- `public/brand/` — final English/Kannada logo lockups and symbol.
- `public/icons/` — licensed local SVG/Lottie icon assets.
- `docs/` — project decisions, content requirements and release gates.

## Styling contract

Tailwind's default colour and font utility palettes are reset in the global theme. Only the hospital token aliases are exposed as utilities. Component CSS must consume canonical custom properties; do not introduce literal colours or additional font families.

## Content boundaries

The hospital fact ledger is the evidence source. Unverified banner details must not become public claims. Build page content only after the relevant facts and clinical copy are approved.

## Future additions — only when justified

- Sitemap integration after the production hostname is confirmed.
- Form provider/backend after the enquiry workflow, privacy handling and ownership are decided.
- Image optimisation workflow once approved photography or licensed image sources are available.
- Analytics after purpose, consent and data ownership are documented.
- Deployment adapter only if the selected host requires one.
