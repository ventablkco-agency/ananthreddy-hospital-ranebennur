# Ananthreddy Hospitals — Website Concept

**Agency:** Ventablk  
**Client display name:** Ananthreddy Hospitals  
**Location:** Ranebennur, Haveri district, Karnataka, India  
**Project stage:** Pre-sales concept / discovery  
**Design direction:** C — Advanced Medical Excellence  
**Implementation status:** Astro foundation and CI verified; navbar is the first section in progress  
**Production domain:** Not selected  
**Deployment provider:** Not selected

This repository is the project source of truth. The banner transcription is recorded in the hospital fact ledger as research evidence, not as production-approved clinical content. The current goal is a high-quality, clearly labelled demonstration website for hospital management review. The concept must not be represented as an official hospital website until the hospital authorizes it.

## Non-negotiable accuracy rules

- Treat third-party directory entries and banner-derived details as research leads unless separately confirmed.
- Do not invent or publish doctors, qualifications, specialties, treatments, facilities, emergency availability, outcomes, awards, accreditation, patient counts, reviews, operating hours, insurance coverage or contact details.
- Mark every unverified fact as `UNVERIFIED`; use visibly labelled placeholders in the private concept.
- Do not imply that a patient enquiry is a confirmed appointment.
- Never imply that a website form is an emergency service.
- Do not collect symptoms, reports, medical history or other sensitive health information in a generic marketing form.
- Use real hospital photography only when supplied or approved. Clearly identify temporary stock imagery as illustrative.
- Do not publish patient images, testimonials or review excerpts without proper permission and approval.

## Approved project decisions

- English display name: Ananthreddy Hospitals (confirmed by agency owner; legal entity name remains to be verified).
- Creative direction: C — Advanced Medical Excellence.
- Palette and bilingual font system: locked in `design-system/brand-tokens.css` and documented in `DESIGN.md`.
- Font pairings: English — Manrope (display) + Source Sans 3 (body/UI); Kannada — Anek Kannada (display) + Noto Sans Kannada (body/UI).
- Stack: Astro static output + TypeScript + Tailwind CSS v4; minimal vanilla JavaScript only when necessary.
- The website must use the shared Ventablk standards and reusable assets; do not duplicate the agency operating system here.

## Engineering verification

- Astro static build, strict diagnostics and design-token guard pass in GitHub Actions.
- Dependencies are locked in `package-lock.json`; CI uses `npm ci`.
- See [build readiness](docs/BUILD_READINESS.md) for remaining visual QA and production gates.

## Development

See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) for setup and commands. See [docs/BUILD_READINESS.md](docs/BUILD_READINESS.md) for the exact engineering and content gates.

## Repository map

- `AGENTS.md` — project-level implementation and content rules.
- `DESIGN.md` — client-specific art direction and tokens.
- `design-system/` — canonical colour and typography tokens.
- `public/brand/` — final English/Kannada logo SVGs and symbol.
- `public/icons/` — downloaded, licensed icon assets.
- `src/pages/` — Astro routes and private previews.
- `src/components/` — reusable interface components.
- `src/layouts/` — shared document shells.
- `src/styles/global.css` — Tailwind entry and global token import.
- `docs/hospital-facts.md` — evidence ledger.
- `docs/content-inventory.md` — page-by-page content requirements.
- `docs/client-approval-checklist.md` — review and release gates.
- `docs/seo-plan.md` — local SEO, technical SEO, content, AEO/GEO and measurement plan.

## Release boundary

The concept is private and defaults to `noindex, nofollow`. Do not enable indexation, connect production analytics or deploy to a live hospital domain until hospital facts, clinical content, privacy handling, domain ownership and written release approval are complete.
