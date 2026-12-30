# Tasks: INFORVERSE Enterprise Website

**Input**: Design documents from `/specs/001-inforverse-website/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: Requested by the constitution and specification for navigation, CTA behavior, FAQ,
responsive navigation, key content, Playwright desktop/mobile journeys, and build validation.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize the React/Vite project and shared tooling.

- [X] T001 Create the frontend directories and static asset structure defined in
  `specs/001-inforverse-website/plan.md` at `src/`, `public/`, and `tests/e2e/`
- [X] T002 Initialize the Vite React TypeScript package with mutually compatible dependencies in
  `package.json`
- [X] T003 Install Tailwind CSS, GSAP, Lenis, Lucide React, Vitest, React Testing Library,
  Playwright, and axe-based browser accessibility tooling
- [X] T004 Configure TypeScript, Vite, Tailwind, Vitest, and Playwright in `tsconfig.json`,
  `vite.config.ts`, `tailwind.config.ts`, `vitest.config.ts`, and `playwright.config.ts`
- [X] T005 [P] Add linting and formatting configuration in `.eslintrc.cjs` and
  `.prettierrc.json`
- [X] T006 [P] Copy supplied brand and reference assets into `public/images/` while retaining
  source copies under `specs/inforverse_spec_kit/references/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Create shared content, rendering, styles, metadata, and test infrastructure required
by every user story.

**CRITICAL**: No user story work can begin until this phase is complete.

- [X] T007 Define typed shared content entities for `PageSection`, `NavigationItem`, `Service`,
  `ArchitectureComponent`, `FAQItem`, and `CredibilityPlaceholder` in `src/content/site.ts`
  based on `specs/001-inforverse-website/data-model.md`
- [X] T008 Define the supplied navigation, hero, ERP, digital asset, architecture, FAQ, and contact
  content in `src/content/site.ts`
- [X] T009 [P] Implement the global brand palette, typography, responsive spacing, reset, and
  overflow guards in `src/styles/index.css`
- [X] T010 [P] Implement the application root and metadata shell in `src/main.tsx`, `src/App.tsx`,
  and `index.html`
- [X] T011 [P] Implement shared accessible section, CTA, icon, image, and text primitives in
  `src/components/ui/`
- [X] T012 [P] Implement reduced-motion detection and animation cleanup hooks in
  `src/hooks/useReducedMotion.ts` and `src/hooks/useAnimationCleanup.ts`
- [X] T013 [P] Configure the unit test setup and browser test fixtures in `src/test/setup.ts` and
  `tests/e2e/fixtures.ts`
- [X] T014 Add verified organization metadata and build-time site configuration in
  `src/content/site.ts` and `index.html`, leaving the canonical URL unset until approved
- [X] T015 Implement static fallback asset paths and reserved image dimensions in
  `src/content/site.ts` and `public/images/`

**Checkpoint**: Foundation ready; all user stories can proceed after shared content and UI primitives
exist.

---

## Phase 3: User Story 1 - Understand INFORVERSE Services (Priority: P1) MVP

**Goal**: Deliver the brand-led hero and both supplied service sections with working CTAs.

**Independent Test**: Open the page, activate both hero CTAs, and verify that the ERP and digital
asset service content is complete and readable.

### Tests for User Story 1

- [X] T016 [P] [US1] Add failing component tests for hero content and both CTA destinations in
  `src/test/App.test.tsx`
- [X] T017 [P] [US1] Add failing component tests for all ERP and digital asset service names in
  `src/test/Services.test.tsx`

### Implementation for User Story 1

- [X] T018 [P] [US1] Implement `PageSection.id` and `NavigationItem.destination` anchor validity for
  shared content using `data-model.md` `PageSection.id` and `NavigationItem.destination`
  validation in `src/content/site.ts`
- [X] T019 [P] [US1] Implement supplied ERP `Service` content with `data-model.md` `Service.name`,
  `Service.description`, and `Service.category` validation in `src/content/site.ts`
- [X] T020 [P] [US1] Implement supplied digital asset `Service` content with `data-model.md`
  `Service.name`, `Service.description`, and `Service.category` validation in
  `src/content/site.ts`
- [X] T021 [US1] Implement the cinematic hero with brand copy, logo, and primary CTAs in
  `src/components/sections/Hero.tsx`
- [X] T022 [P] [US1] Implement the ERP Support editorial section in
  `src/components/sections/ERPSupport.tsx`
- [X] T023 [P] [US1] Implement the Enterprise Digital Asset Orchestration cards in
  `src/components/sections/DigitalAssets.tsx`
- [X] T024 [US1] Implement hero CTA and section anchor behavior according to
  `contracts/ui-interactions.md` in `src/components/sections/Hero.tsx`
- [X] T025 [US1] Integrate the hero and service sections into `src/App.tsx`

**Checkpoint**: User Story 1 should be independently functional and deliver an MVP.

---

## Phase 4: User Story 2 - Navigate and Explore the Single-Page Experience (Priority: P1)

**Goal**: Provide accessible desktop/mobile navigation with active-section state and all primary
destinations.

**Independent Test**: Open desktop and mobile layouts, use keyboard and pointer navigation, and
verify every label reaches an existing section.

### Tests for User Story 2

- [X] T026 [P] [US2] Add failing navigation tests for desktop links, active state, and mobile menu
  behavior in `src/test/Navigation.test.tsx`
- [X] T027 [P] [US2] Add Playwright desktop/mobile navigation and overflow tests in
  `tests/e2e/navigation.spec.ts`

### Implementation for User Story 2

- [X] T028 [P] [US2] Implement the navigation contract using `NavigationItem.label`,
  `NavigationItem.destination`, and `NavigationItem.order` validation from
  `data-model.md` in `src/content/site.ts`
- [X] T029 [US2] Implement responsive desktop and mobile header navigation in
  `src/components/navigation/Header.tsx`
- [X] T030 [US2] Implement the active-section observer and in-page navigation state in
  `src/hooks/useActiveSection.ts`
- [X] T031 [US2] Implement keyboard-visible focus, menu ARIA state, Escape handling, and mobile menu
  closing in `src/components/navigation/Header.tsx`
- [X] T032 [US2] Integrate Header navigation destinations with section IDs in `src/App.tsx`

**Checkpoint**: User Stories 1 and 2 should work independently and together.

---

## Phase 5: User Story 3 - Understand the Enterprise Architecture (Priority: P2)

**Goal**: Explain banking, payment, orchestration, wallet, settlement, and reconciliation
relationships in a static and accessible architecture experience.

**Independent Test**: Disable motion and advanced rendering, then verify every architecture label
and relationship remains readable without horizontal overflow.

### Tests for User Story 3

- [X] T033 [P] [US3] Add failing architecture tests for labels, text alternatives, and mobile overflow
  in `src/test/Architecture.test.tsx`
- [X] T034 [P] [US3] Add Playwright architecture fallback tests for reduced motion and unavailable
  enhancement rendering in `tests/e2e/architecture.spec.ts`

### Implementation for User Story 3

- [X] T035 [P] [US3] Implement `ArchitectureComponent.name`, `ArchitectureComponent.role`, and
  `ArchitectureComponent.category` content using `data-model.md` validation in
  `src/content/site.ts`
- [X] T036 [US3] Implement the accessible architecture section and static text/SVG relationships in
  `src/components/sections/Architecture.tsx`
- [X] T037 [P] [US3] Implement device capability and reduced-motion fallback detection in
  `src/hooks/useVisualFallback.ts`
- [X] T038 [P] [US3] Implement responsive architecture layouts that avoid horizontal overflow in
  `src/components/sections/Architecture.tsx` and `src/styles/index.css`
- [X] T039 [US3] Integrate the Architecture section into `src/App.tsx`

**Checkpoint**: Architecture remains usable when motion or advanced visual rendering is unavailable.

---

## Phase 6: User Story 4 - Get Answers and Start a Conversation (Priority: P2)

**Goal**: Provide a keyboard-accessible FAQ and a safe contact CTA using approved or placeholder
contact routing.

**Independent Test**: Operate every FAQ item by keyboard and verify the contact CTA has no fabricated
details.

### Tests for User Story 4

- [X] T040 [P] [US4] Add failing FAQ interaction tests for `aria-expanded`, answer association, and
  keyboard activation in `src/test/FAQ.test.tsx`
- [X] T041 [P] [US4] Add Playwright FAQ and contact CTA tests in `tests/e2e/contact.spec.ts`

### Implementation for User Story 4

- [X] T042 [P] [US4] Implement FAQ content and `FAQItem.id`, `FAQItem.question`, and
  `FAQItem.answer` validation from `data-model.md` in `src/content/site.ts`
- [X] T043 [US4] Implement the accessible FAQ accordion according to
  `contracts/ui-interactions.md` in `src/components/sections/FAQ.tsx`
- [X] T044 [P] [US4] Implement the Contact CTA with a clearly labeled configuration placeholder in
  `src/components/sections/Contact.tsx`
- [X] T045 [US4] Implement the premium footer and Back to Top behavior in
  `src/components/layout/Footer.tsx`
- [X] T046 [US4] Integrate FAQ, Contact, and Footer into `src/App.tsx`

**Checkpoint**: FAQ and contact interactions are independently operable by keyboard and pointer.

---

## Phase 7: User Story 5 - Review Credibility and Insights Safely (Priority: P3)

**Goal**: Present enterprise expertise and labeled placeholder credibility, partner, and insight
content without fabricated claims.

**Independent Test**: Review the rendered credibility and insight sections and confirm every
unverified item is visibly labeled as placeholder or draft.

### Tests for User Story 5

- [X] T047 [P] [US5] Add failing placeholder content tests for testimonials, partners, insights,
  certifications, and metrics in `src/test/Credibility.test.tsx`
- [X] T048 [P] [US5] Add Playwright content-integrity tests in
  `tests/e2e/content-integrity.spec.ts`

### Implementation for User Story 5

- [X] T049 [P] [US5] Implement `CredibilityPlaceholder.section`, `CredibilityPlaceholder.label`,
  and `CredibilityPlaceholder.status` validation from `data-model.md` in `src/content/site.ts`
- [X] T050 [US5] Implement enterprise capability and Why INFORVERSE content in
  `src/components/sections/About.tsx`
- [X] T051 [P] [US5] Implement clearly labeled testimonial and partner placeholder sections in
  `src/components/sections/Credibility.tsx`
- [X] T052 [P] [US5] Implement clearly marked draft industry insight cards in
  `src/components/sections/Insights.tsx`
- [X] T053 [US5] Integrate About, Credibility, and Insights into `src/App.tsx`

**Checkpoint**: User Story 5 safely renders credibility content without unsupported claims.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Complete motion, image, SEO, performance, accessibility, and final validation.

- [X] T054 [P] Implement GSAP/ScrollTrigger reveal and Lenis synchronization with reduced-motion
  checks and cleanup in `src/components/motion/`
- [X] T055 [P] Lazy-load below-the-fold media and reserve dimensions in
  `src/components/sections/`, `src/components/layout/`, and `src/styles/index.css`
- [X] T056 [P] Complete favicon, social metadata, canonical configuration, and Organization metadata
  in `public/` and `index.html`
- [X] T057 [P] Add automated overflow, asset, broken-link, and fallback checks in
  `tests/e2e/responsive.spec.ts`
- [X] T058 [P] Run Lighthouse or equivalent measured browser validation and store only actual
  results in `specs/001-inforverse-website/validation.md`
- [X] T059 Run the full unit suite and fix failures in `src/test/`
- [X] T060 Run the complete Playwright suite and fix failures in `tests/e2e/`
- [X] T061 Run lint, formatting, and production build commands in `package.json`
- [X] T062 Verify all user-story acceptance scenarios, quickstart checks, and constitution quality
  gates against `specs/001-inforverse-website/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- Setup (Phase 1) has no dependencies.
- Foundational (Phase 2) depends on Setup and blocks every user story.
- User Stories 1-5 depend on Foundational and may proceed in parallel after it completes.
- Polish (Phase 8) depends on all desired user stories completing.

### User Story Dependencies

- **US1**: No dependency beyond Foundational.
- **US2**: Integrates with US1 section IDs but remains independently testable after Foundation.
- **US3**: No dependency on US1, US2, US4, or US5 beyond shared primitives.
- **US4**: No dependency on US1-3 beyond shared layout primitives.
- **US5**: No dependency on US1-4 beyond shared layout and placeholder configuration.

### Within Each User Story

- Tests must be written and observed failing before implementation.
- Content and data constraints precede presentation components.
- Shared UI components precede section integration.
- Story integration occurs before moving to the next checkpoint.

---

## Parallel Opportunities

- Setup tasks T005-T006 can run in parallel.
- Foundational tasks T009-T013 can run in parallel after T007-T008 establish content types.
- Each user-story test pair can run in parallel.
- Separate section components in the same story can run in parallel when they do not share an
  incomplete source file.
- US1-US5 can run independently once the Foundational phase completes.

## Parallel Example: User Story 1

```text
Task: "T016 Add failing hero and CTA tests in src/test/App.test.tsx"
Task: "T017 Add failing ERP and digital asset tests in src/test/Services.test.tsx"
Task: "T022 Implement ERP section in src/components/sections/ERPSupport.tsx"
Task: "T023 Implement digital asset section in src/components/sections/DigitalAssets.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 Setup.
2. Complete Phase 2 Foundation.
3. Complete Phase 3 User Story 1.
4. Run T016-T025 tests and stop for independent MVP validation.
5. Deploy/demo only after the US1 checkpoint passes.

### Incremental Delivery

1. Add US2 for complete navigation.
2. Add US3 for architecture.
3. Add US4 for FAQ and contact.
4. Add US5 for credibility and insights.
5. Finish cross-cutting polish and measured validation.

### Parallel Team Strategy

1. Team completes Setup and Foundational together.
2. Developer A: US1.
3. Developer B: US2.
4. Developer C: US3.
5. Developer D: US4.
6. Developer E: US5.
7. Team completes Phase 8 validation together.

---

## Notes

- Tasks marked [P] use different files or independent content work with no dependency on incomplete tasks.
- Every user-story task carries [US1]-[US5] as required.
- Data-model constrained fields are cited explicitly in the implementing tasks.
- Run tests before implementation for test-driven tasks and stop at each checkpoint.
