# DESIGN.md — Ananthreddy Hospitals

**Status:** English and Kannada logo artwork finalised for website use by agency owner; hospital management sign-off pending  
**Direction:** C — Advanced Medical Excellence  
**Project stage:** Pre-sales concept  
**Client display name:** Ananthreddy Hospitals (English display name confirmed by agency owner)

## 1. Creative thesis

Create a digitally confident, clinically credible and human-centred hospital experience. The interface should feel precise and established without becoming cold or intimidating. Prioritise quick access to verified care information, clinicians, contact details and directions.

## 2. Visual system — selected working brand tokens

The agency owner has selected this palette and font pairing for the website and brand exploration. The colours are visual estimates based on the supplied hospital banner, not sampled from original vector brand files. Retain them consistently in Figma and website design unless the final approved logo artwork requires a documented adjustment.

- Primary brand colour: **Banner Navy `#003B7A`** — use for wordmarks once approved, headings, primary buttons, navigation and high-contrast text.
- Secondary brand colour: **Banner Cyan `#00AFC7`** — use for small accents, active states, icon highlights and restrained graphic details. Do not use this bright cyan for small text on white; its contrast is insufficient for WCAG AA body text.
- Accessible cyan alternative: **Deep Teal `#007F96`** — use for links or small accent text on white when a cyan-family colour is needed; verify contrast in final components.
- Soft canvas: **Soft White `#F7FAFC`** for the page background.
- Subtle surface: **Cool Mist `#EAF3F7`** for alternating sections and quiet panels.
- Primary surface: **Clean White `#FFFFFF`** for cards and content surfaces.
- Main text: **Deep Ink `#142C42`**; secondary text: **Slate `#53697A`**.
- Avoid using red as a decorative brand accent; reserve high-attention colours for real urgent/status information.
- **English display/headings:** Manrope.
- **English body/UI:** Source Sans 3.
- **Kannada display/headings:** Anek Kannada.
- **Kannada body/UI:** Noto Sans Kannada.
- **Language parity is mandatory:** English and Kannada have equal importance. Match typographic hierarchy, prominence, contrast, spacing, content completeness and CTA visibility. Do not demote Kannada to a small translation, footnote, secondary toggle or decorative line. Design bilingual layouts deliberately for script-specific line lengths and wrapping.
- Use only these four font families. Apply the correct display/body pairing according to each content block's language. Production font files still need to be loaded and tested in the Astro implementation.
- Layout: generous whitespace, strong alignment, asymmetrical editorial moments balanced with simple patient-friendly information layouts.
- Iconography: consistent SVG icon set; no emoji.
- Photography: real facility, clinicians and staff images after client permission. Do not imply stock photos depict the hospital.

## 3. Signature design device

A disciplined clinical grid with a narrow accent rule and structured section numbering. Use this sparingly to create recognition without ornamental noise. The hero should be typography-led and image-led, not a dashboard of fake statistics.

## 4. Core user journeys

1. Find the hospital's verified location and contact number.
2. Understand which verified departments/services are available.
3. Find clinician names, qualifications and schedules when supplied and approved.
4. Request an appointment or callback using a clearly labelled enquiry flow.
5. Find patient information, timings and directions.
6. Access emergency instructions only when the hospital confirms the actual process.

## 5. Homepage composition hypothesis

1. Compact utility row only for verified contact/operating information.
2. Header: approved logo/name, concise navigation, one clear primary action.
3. Hero: meaningful positioning statement, short explanatory copy, primary appointment/enquiry action and secondary directions/contact action; use real approved imagery or a clearly marked concept placeholder.
4. Verified trust band: only facts supported by hospital documentation.
5. Departments/services: only confirmed specialties.
6. Clinician feature: only approved clinician profiles and credentials.
7. Infrastructure/facilities: verified assets and descriptions.
8. About section: hospital-approved history and positioning.
9. Patient information and FAQs sourced from real enquiries and clinician/management approval.
10. Location/contact with consistent approved NAP and map.
11. Footer with legal/privacy links and correct entity details.

## 6. Component and interaction rules

- One primary CTA per section; secondary actions must be visually subordinate.
- Use semantic links for navigation and buttons for actions.
- Mobile call/WhatsApp affordances only after ownership and numbers are verified.
- Sticky mobile actions must not cover content, keyboard focus or browser controls.
- Forms show labels, validation, consent/privacy explanation, response expectations, success and error states.
- Respect reduced motion; avoid autoplay and motion that delays essential information.
- No carousel unless the content genuinely benefits from it.

## 7. Responsive behavior

Design fluidly and test at 320, 360, 390, 430, 768, 1024, 1280 and 1440 CSS px plus intermediate widths. Check long clinician names, language expansion, image crops, keyboard navigation, browser zoom, landscape and sticky UI.

## 8. Content integrity

No invented years, patient counts, success rates, doctor counts, accreditation, insurance, emergency coverage, testimonials or claims. Placeholders must say `[HOSPITAL TO CONFIRM]` and be visually obvious in the concept.

## 9. Approval record

- Creative direction C selected by agency owner.
- Palette selected by agency owner: Banner Navy `#003B7A`, Banner Cyan `#00AFC7`, Deep Teal `#007F96`, Soft White `#F7FAFC`, Cool Mist `#EAF3F7`, Clean White `#FFFFFF`, Deep Ink `#142C42`, Slate `#53697A`.
- Typography selected by agency owner: English — Manrope (display) + Source Sans 3 (body/UI); Kannada — Anek Kannada (display) + Noto Sans Kannada (body/UI), with equal language hierarchy.
- Canonical CSS tokens are stored in `design-system/brand-tokens.css`; usage and restrictions are documented in `design-system/README.md`.
- Automated source guard: `node scripts/check-design-tokens.mjs`. Run before commits and add to CI when CI is established.
- The palette and typography have been added to the Figma brand identity frame. Colour values remain banner-photo estimates until original brand source files are supplied or management confirms them.
- English and Kannada wordmarks are finalised in Figma and polished for web use: white keyline strokes removed, English wordmark unified in Manrope ExtraBold, original two-colour A mark and cyan/navy fills retained. Production SVG assets are in `public/brand/`.
- Website logo usage: desktop header 40–44 CSS px high (max width 220px); mobile 34–38px high (max width 190px); footer 56–72px high. Preserve aspect ratio. Use SVG and match the wordmark to the active language. Full-colour marks are for light backgrounds only.
- Favicon: use `public/brand/favicon.svg`; standalone mark: `public/brand/symbol.svg`.
- Hospital management sign-off on the visual identity: pending.
- Hospital management sign-off: pending.
