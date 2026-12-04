# Build readiness gate

**Current branch:** `feature/section-01-navbar`  
**Project status:** foundation scaffold in progress; navbar draft exists  
**Production domain:** not confirmed  
**Deployment provider:** not confirmed

## Foundation checklist

- [x] Official English display name recorded as Ananthreddy Hospitals.
- [x] English and Kannada logo SVGs stored in `public/brand/`.
- [x] Eight-colour palette and four-font bilingual system stored in canonical tokens.
- [x] Local icon collections and licence notes stored in `public/icons/`.
- [x] Astro static-site configuration added.
- [x] Tailwind CSS v4 configured through the official Vite plugin.
- [x] Strict TypeScript configuration added.
- [x] Global stylesheet imports Tailwind and canonical brand tokens.
- [x] Shared document layout and temporary noindex policy added.
- [x] CI quality/build workflow added.
- [ ] Run npm install and commit the generated package-lock.json; CI currently uses npm install until this lockfile is committed.
- [ ] Confirm latest GitHub Actions run passes token guard, Astro diagnostics and production build.
- [ ] Fix any diagnostics/build errors.
- [ ] Confirm GitHub Actions workflow succeeds.
- [ ] Confirm local preview on mobile, tablet and desktop.
- [ ] Confirm exact Google Fonts delivery or replace with self-hosted WOFF2 files after validating licences and subsets.
- [ ] Confirm production hostname and deployment provider before adding sitemap/canonical/deployment configuration.

## Content and launch gates (not required to start the navbar)

- [ ] Final brand identity signed off by hospital management.
- [ ] Hospital facts and clinician credentials approved.
- [ ] Service list and diagnostic-centre relationship confirmed.
- [ ] Contact details, opening hours and map pin verified.
- [ ] Photography supplied or licensed and clearly distinguished from actual hospital imagery.
- [ ] Page structure and patient-facing copy approved.
- [ ] Privacy, enquiry and appointment workflow approved.
- [ ] Production domain, analytics ownership and deployment access agreed.
- [ ] Final hospital management approval before public launch.

## What "ready to build" means

The engineering foundation must install, type-check, pass the token guard, build successfully and produce a responsive local preview. A scaffold committed to GitHub is not proof of a successful build. Do not mark this gate complete until the unchecked engineering checks above have been run.
