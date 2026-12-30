# INFORVERSE — Enterprise Website

A single-page marketing site for INFORVERSE, built with React 19, TypeScript, and Vite. It features a fixed responsive header, an animated hero with a connected-world SVG globe, service sections (ERP support, digital asset orchestration), an FAQ accordion, and scroll-driven animations powered by GSAP ScrollTrigger + Lenis smooth scrolling.

## Prerequisites

- **Node.js** 20 or later
- **npm** 10 or later (ships with Node 20+)

## Installation

Clone the repository and install dependencies:

```sh
git clone <repository-url>
cd inforverse
npm ci
```

> `npm ci` installs the exact versions locked in `package-lock.json`. Use `npm install` only if you intend to update dependencies.

## Running the app

### Development server

```sh
npm run dev
```

Starts the Vite dev server (default: <http://localhost:5173>) with hot-module replacement.

### Production build

```sh
npm run build
```

Type-checks the project (`tsc -b`) and outputs a production bundle to `dist/`.

### Preview the production build

```sh
npm run preview
```

Serves the `dist/` output locally so you can verify the built site.

## Testing

### Unit / component tests

```sh
npm run test
```

Runs the Vitest suite (jsdom environment) once. Use `npm run test:watch` for watch mode.

### End-to-end tests

```sh
npx playwright install
npm run test:e2e
```

Installs Playwright browsers (first run only), then runs the Playwright specs in `tests/e2e/` against the app.

## Other scripts

- `npm run lint` — TypeScript type-check only (`tsc -b --pretty false`)
- `npm run format` — Format sources with Prettier (`src/**/*.{ts,tsx,css}`)

## Project structure

```text
public/images/        Static image assets (logo, hero/section imagery)
src/
  components/         UI components (hero, erp, layout, footer)
  content/site.ts     All site copy and data (services, nav, FAQ)
  hooks/              useActiveSection, useReducedMotion, useAnimationCleanup
  styles/index.css    Global styles, design tokens, section layouts
  App.tsx             Section components composing the page
  main.tsx            Entry point
tests/e2e/            Playwright end-to-end specs
specs/                Spec-kit feature specifications and references
```

## Accessibility & motion

The site honors `prefers-reduced-motion`: Lenis smooth scrolling and GSAP animations are disabled for users who request reduced motion.
