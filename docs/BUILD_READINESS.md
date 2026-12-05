# Build readiness gate

**Current branch:** `feature/section-01-navbar`  
**Project status:** engineering foundation verified; ready to continue navbar implementation  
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
- [x] Section 01 responsive navbar implemented with bilingual logo support, icon-led navigation, patient-support illustration and accessible right-side menu.
- [x] Navbar design-token, Astro diagnostics and production build checks passed in GitHub Actions.
- [x] `package-lock.json` generated and committed by CI.
- [x] CI passed design-token guard, Astro diagnostics and production build on the lockfile-generation run.
- [x] CI passed using `npm ci` and the committed lockfile (run 47360285257).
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

The engineering foundation must install, type-check, pass the token guard, build successfully and produce a responsive local preview. The automated CI run is green with the committed lockfile, token guard, Astro diagnostics and static build. The repo is ready for section-by-section implementation. Responsive visual QA and local font hosting remain follow-up quality tasks; production and clinical-content release gates remain separate. The content and release gates above remain separate from the ability to build the navbar and subsequent sections.
