# Quickstart Validation

## Prerequisites

- Node.js and npm compatible with the selected React/Vite release
- Browser access for desktop and mobile Playwright checks
- Supplied logo and reference files under `specs/inforverse_spec_kit/references/`

## Setup

```powershell
npm install
npm run dev
```

## Component Validation

```powershell
npm test
```

Verify:

- Hero CTAs resolve to Services and Solutions.
- Navigation exposes active sections and works through keyboard focus.
- Mobile navigation opens, closes, and navigates.
- FAQ buttons update expanded state and reveal answers.
- Placeholder credibility content remains explicitly labeled.

## End-to-End Validation

```powershell
npm run test:e2e
```

Run desktop and mobile journeys for:

- Initial page load and section navigation.
- Hero CTA behavior.
- FAQ keyboard operation.
- Architecture static fallback.
- Footer Back to Top behavior.
- Reduced-motion mode.
- 320px through wide-desktop overflow.

## Production Validation

```powershell
npm run build
npm run preview
```

Confirm the preview contains no dead controls or broken local assets, and run link, accessibility,
SEO metadata, and responsive checks. Record actual results rather than unsupported Lighthouse claims.
