# Ananthreddy Hospitals — Design System

This folder is the canonical source of truth for website colours and typography.

## Locked typography pairings

| Language | Display / headings | Body / UI |
|---|---|---|
| English | Manrope | Source Sans 3 |
| Kannada | Anek Kannada | Noto Sans Kannada |

English and Kannada have equal importance. Use lang="en" or lang="kn" on each language block so CSS selects the correct display and body families. Do not make Kannada smaller, less prominent or secondary by default.

Use display faces for headings and deliberate display moments. Use body faces for paragraphs, navigation, labels, forms and long-form reading. Both language systems must receive equivalent hierarchy and responsive care.

## Locked colour palette

| Token | Value | Intended role |
|---|---|---|
| --brand-navy | #003B7A | Primary brand, major headings, primary actions |
| --brand-cyan | #00AFC7 | Restrained accent and graphic highlight |
| --brand-teal | #007F96 | Readable cyan-family text, links and focus |
| --surface-soft | #F7FAFC | Main page canvas |
| --surface-mist | #EAF3F7 | Quiet panels and alternating surfaces |
| --surface-white | #FFFFFF | Primary content surface |
| --text-primary | #142C42 | Main text |
| --text-secondary | #53697A | Supporting text |

No other colour values are permitted in website UI. Do not introduce arbitrary hex, RGB, HSL, named colours, gradients or one-off Tailwind arbitrary colour classes. Use semantic CSS variables in brand-tokens.css. If a new semantic role is required, map it to one of these eight approved values; do not invent a ninth colour.

Bright cyan is an accent, not a small-text colour on white. Use approved deep teal for readable cyan-family text and interactive focus treatments, and verify contrast in context.

## Implementation

Import design-system/brand-tokens.css once from the application's global stylesheet. All page and component styles must consume its CSS custom properties. Keep framework-specific Tailwind configuration as aliases to these tokens; never duplicate literal colour values in Tailwind config.

The four font families are the only permitted font families. Load licensed, production-ready font files (prefer self-hosted WOFF2 subsets) and define @font-face declarations centrally when the Astro scaffold is created. Do not silently substitute a fifth family. Generic sans-serif is only a final system fallback.

## Non-negotiable review rules

- No component may contain a raw colour literal.
- No component may declare an unapproved font family.
- No extra palette colours for hover, borders, badges, charts, status or decoration; derive those states from the eight tokens.
- No gradient or opacity overlay that creates an unapproved new brand colour in the UI.
- SVG icons should use currentColor or inherit a semantic token; do not hard-code their own palette.
- Keep English and Kannada equally visible and complete.
- Run node scripts/check-design-tokens.mjs before every commit and in CI once CI is introduced.

The palette was estimated from the supplied hospital banner photograph. It is the selected working palette; hospital management sign-off and original brand-source colour sampling remain outstanding.
