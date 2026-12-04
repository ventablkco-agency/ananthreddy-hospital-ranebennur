# useAnimations — Ananthreddy Hospitals

Curated animated interface icons downloaded from [useAnimations](https://useanimations.com/).

## Included Lottie assets

| File | Website use | Interaction |
|---|---|---|
| `arrow-right.json` | Service links, CTA affordances | Hover replay |
| `menu.json` | Mobile navigation toggle | Click toggle |
| `chevron-down.json` | Dropdowns and accordions | Hover replay |
| `external-link.json` | External directions and partner links | Hover replay |
| `calendar.json` | Appointment and visit prompts | Hover |
| `check-circle.json` | Form success and verified states | Click replay |
| `heart.json` | Compassion / care accent where appropriate | Click toggle |
| `shield.json` | Trust and privacy content | Hover replay |
| `info.json` | Supporting information and tooltips | Hover |
| `mail.json` | Email contact | Hover |
| `user.json` | Doctor/profile references | Hover replay |
| `users.json` | Care team / patient community | Hover replay |
| `phone.json` | Tap-to-call affordance | Click replay |
| `phone-call.json` | Call action | Click replay |
| `map-pin.json` | Location and directions | Hover replay |
| `clock.json` | Visiting hours (only after hours verified) | Hover replay |
| `scroll-down.json` | Optional hero scroll cue | Loop |
| `loading.json` | Form submission/loading state | Loop |
| `plus-to-x.json` | Accordion / mobile menu state | Click toggle |

## How to use

Each selected icon includes its Lottie JSON animation and a matching static SVG fallback. The SVG files are first-frame static renders extracted from the official useAnimations icon previews; they are not separately hand-redrawn variants. The project is Astro/static-first, so do not add the React-only `react-useanimations` dependency just to use these assets. Use a lightweight Lottie player only in the component that needs motion, and load it lazily.

Example asset paths:
- `/icons/useanimations/phone.json`
- `/icons/useanimations/map-pin.json`

For production use:
- Prefer the matching `.svg` fallback for essential UI that must render without JavaScript; use the `.json` animation only when its interaction adds useful feedback.
- Use Lottie only for small, meaningful interaction feedback; never animate every service card.
- Respect `prefers-reduced-motion` and provide a static fallback.
- Use `aria-hidden="true"` for decorative icons. If an icon conveys meaning by itself, provide an accessible label.
- Do not rely on icons alone for navigation, appointment actions, or clinical information.
- Do not use generic symbols to represent specific treatments, specialties, medical equipment, or clinical certifications unless the symbol is accurate and the service is confirmed.

## Scope and provenance

This is a curated selection, not a copy of all 300 useAnimations icons. The source catalogue includes general interface icons, not a complete healthcare/clinical icon system. Additional static service pictograms should be selected separately and kept visually consistent.

- Source: https://useanimations.com/
- Catalogue: https://useanimations.com/icons.json
- Documentation: https://useanimations.com/documentation
- Licence terms: https://useanimations.com/licencing-and-terms
- Licence: MIT; commercial use and modification permitted; attribution optional.

Each JSON file was downloaded from `https://useanimations.com/icons/{id}.json`.
