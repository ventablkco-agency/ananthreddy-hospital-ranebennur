# Development setup

## Runtime

- Node.js **22.23.4 or newer** (see `.nvmrc` and `package.json`).
- npm **10 or newer**.
- Git and a code editor.

## First run

```bash
nvm install
nvm use
npm install
npm run dev
```

Open the local URL printed by Astro. The current root page is a private navbar-only review surface; it is not the completed homepage.

## Quality gates

```bash
npm run check:tokens
npm run check:astro
npm run build
```

Before the first verified build, run `npm install` to generate and commit `package-lock.json`. Then change CI installation to `npm ci` so dependency resolution is reproducible.

## Design-system rules

- Import the canonical brand tokens through `src/styles/global.css`.
- Use only the four approved font families and eight approved palette colours documented in `design-system/README.md`.
- Never add a raw colour, a new font family, a gradient or a shadow without updating the design system through an explicit owner-approved decision.
- English and Kannada must receive equal visual hierarchy. Set the correct `lang` attribute on language-specific blocks.
- Use the approved SVG logos from `public/brand/` and icons from `public/icons/`.

## Content and privacy

The project is a private pre-sales concept. Pages default to `noindex, nofollow`. Do not switch indexation on until the domain, hospital facts, content, privacy and production approval are complete. Never add patient data or secrets to the repository.

## Deployment

The project builds as a static site. The deployment provider and production domain have not been selected. Do not add provider-specific adapters, deployment secrets or production workflows until that decision is recorded.
