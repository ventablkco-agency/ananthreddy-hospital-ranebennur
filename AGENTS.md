# Project instructions — Ananthreddy Hospitals

## Always read first
1. `README.md`
2. `DESIGN.md`
3. `docs/hospital-facts.md`
4. `docs/content-inventory.md`
5. `docs/seo-plan.md`
6. `docs/ARCHITECTURE.md` and `docs/BUILD_READINESS.md`
7. The shared Ventablk agency standards in `ventablk-agency-os` when available.

## Shared skill source
The canonical shared workflows live in https://github.com/ventablkco-agency/ventablk-agency-os/tree/main/.agents/skills. For this project, load the relevant `SKILL.md` files explicitly when working in ordinary ChatGPT chat; do not assume the repo URL alone makes them available.

## Project status
This is a pre-sales website concept, not an approved official hospital website. The English display name Ananthreddy Hospitals is confirmed by the agency owner. Legal entity details, clinical claims, doctors, services, contact details, hospital photography and management brand sign-off remain pending. Keep placeholders explicit and conspicuous.

## Engineering defaults
- Astro static output + TypeScript + Tailwind CSS v4.
- Use Node.js 22.23.4 or newer and npm 10 or newer.
- Prefer semantic HTML and static-rendered content; add client JavaScript only for a clear interaction requirement.
- Use strict TypeScript, reusable components, design tokens and small dependencies.
- Do not introduce React, animation libraries, databases, CMSs or form backends without a requirement and recorded decision.
- Mobile-first for Indian visitors and average mobile networks.
- Target WCAG 2.2 AA; test keyboard, focus, contrast, labels, zoom/reflow and reduced motion.
- Optimize responsive images, font loading, JavaScript and layout stability.

## Mandatory brand-token enforcement
- The only permitted colour palette is the eight values in `design-system/brand-tokens.css`; no extra colours, arbitrary hex/RGB/HSL/named colours, gradients or opacity-derived colour treatments.
- The only permitted font families are English display Manrope, English body Source Sans 3, Kannada display Anek Kannada and Kannada body Noto Sans Kannada. Do not introduce a fifth font.
- Import `design-system/brand-tokens.css` once through `src/styles/global.css` and consume only its CSS variables/semantic aliases throughout the site.
- Tailwind's default colour and font palettes are reset; use only the custom hospital token utilities.
- Apply `lang="en"` or `lang="kn"` to language-specific content blocks so language-aware font tokens resolve correctly. English and Kannada must have equal hierarchy and prominence.
- Run `npm run check:tokens` before every commit. CI runs the token guard and Astro diagnostics. Any exception requires explicit owner approval and a documented update to canonical tokens first.

## Visual quality
- Follow `DESIGN.md`; do not apply a generic template or reproduce a previous client's visual identity.
- Design a coherent system: type roles, spacing, colour, grid, image treatment, interaction states and responsive behavior.
- No generic AI visual tropes, gratuitous gradients, excessive glassmorphism, emoji icons, repeated identical card grids, decorative blobs or animation used to compensate for weak composition.
- Use authentic client imagery when approved. Clearly label temporary illustrative assets.
- Motion must be purposeful, restrained, accessible and unnecessary for understanding content.

## Healthcare trust and safety
- Never fabricate credentials, services, outcomes, awards, accreditations, statistics, reviews or patient stories.
- Do not publish medical advice, diagnosis or treatment recommendations as hospital content without clinician approval.
- Do not claim emergency/24x7 service unless verified.
- Do not collect health information through ordinary marketing forms.
- A callback/appointment request is not a confirmed booking.
- Never expose secrets, private form data or patient information in source control, analytics or logs.

## SEO, AEO and local discovery
- Build indexable, useful, unique pages for actual patient intent and local service areas; avoid doorway pages and keyword stuffing.
- Use accurate entity identity, consistent approved NAP details, crawlable HTML, descriptive titles, internal links, canonical URLs, sitemap and robots rules.
- Add only structured data that accurately describes visible, verified content.
- Do not promise rankings, indexing, AI citations or leads. Do not add `llms.txt` as a supposed Google ranking lever.
- Create a measurement and content-maintenance plan; search visibility requires ongoing work beyond launch.

## Git and delivery
- Keep `main` stable; work on a descriptive feature branch and use reviewable commits/PRs.
- Never deploy to a live hospital domain or merge production changes without explicit approval.
- Run `npm run check:all` and inspect the actual responsive preview before declaring completion.
- The concept defaults to `noindex, nofollow` until production approval and a canonical domain are configured.
- Report exactly what was tested, what failed, and what remains unverified.
