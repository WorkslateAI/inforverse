---

description: "Implementation tasks for the INFORVERSE hero banner"
---

# Tasks: INFORVERSE Hero Banner

**Input**: Design documents from `specs/003-inforverse-hero/`

**Prerequisites**: `plan.md` and `spec.md`; implementation decisions and validation guidance are in
`research.md`, `data-model.md`, `contracts/hero-interactions.md`, and `quickstart.md`.

**Tests**: Focused unit and browser tests are required by the constitution, specification, and
quickstart. Write each story's tests before its behavioral implementation and verify the missing
behavior is detected.

**Organization**: Tasks are grouped by the three prioritized user stories in `spec.md`.

## Phase 1: Setup

**Purpose**: Project initialization and basic structure.

No project initialization or dependency changes are required. The existing React, Vite, CSS,
Vitest, Playwright, and axe-core setup is reused.

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared prerequisites that must be complete before user-story implementation.

No separate blocking infrastructure is required; the hero uses existing section IDs and shared
site content configuration.

## Phase 3: User Story 1 - Understand the INFORVERSE Offering (Priority: P1) - MVP

**Goal**: Present the approved hero copy, supplied brand, connected-world visual, and primary
service action.

**Independent Test**: Open the home page and verify that the brand statement, full headline,
supporting copy, connected-world visual, and “Explore Our Services” action are visible and
understandable without scrolling; activate the action and confirm it reaches Services.

### Tests for User Story 1

- [X] T001 [P] [US1] Add unit coverage for the exact hero copy, accessible heading, logo, and `#services` primary action in `src/test/App.test.tsx`
- [X] T002 [P] [US1] Add a browser test for initial hero visibility, copy, service action destination, and desktop composition in `tests/e2e/hero.spec.ts`; align the legacy hero CTA assertion in `tests/e2e/homepage.spec.ts`

### Implementation for User Story 1

- [X] T003 [US1] Define typed hero copy and the primary hero action in `src/content/site.ts`, following `data-model.md` for `HeroContent.brandStatement`, `HeroContent.headline`, `HeroContent.emphasizedPhrase`, `HeroContent.supportingCopy`, `HeroAction.label`, `HeroAction.destination`, and `HeroAction.role`
- [X] T004 [P] [US1] Create a responsive decorative connected-world SVG in `src/components/hero/ConnectedWorldVisual.tsx`, following `data-model.md` for `HeroVisual.subject`, `HeroVisual.decorative`, `HeroVisual.alternative`, and `MotionPreference.reducedMotion`
- [X] T005 [US1] Update the existing Hero markup in `src/App.tsx` to use the configured copy, display “Connected Future” emphasis, render the visual independently from the copy/actions, provide only “Explore Our Services” as the hero action, and retain the scroll cue
- [X] T006 [P] [US1] Style the desktop two-column hero, readable copy hierarchy, blue emphasis, decorative visual, and section transition in `src/styles/index.css`

**Checkpoint**: The hero explains the offering and its service action works without relying on the
header changes in User Story 2.

## Phase 4: User Story 2 - Navigate or Start a Conversation from the Hero (Priority: P1)

**Goal**: Match the reference header destinations and make its Get in Touch action reach Contact.

**Independent Test**: Use pointer and keyboard to activate Home, Services, Solutions, About,
Insights, and Get in Touch; verify the corresponding existing section is reached and Home is
identified as current at the top.

### Tests for User Story 2

- [X] T007 [P] [US2] Add unit tests for the five primary header destinations, current Home state, and Get in Touch destination in `src/test/App.test.tsx`
- [X] T008 [P] [US2] Add browser coverage for header destinations, keyboard activation, current-section indication, and Get in Touch in `tests/e2e/hero.spec.ts`

### Implementation for User Story 2

- [X] T009 [US2] Update the typed header destinations and define the Get in Touch action in `src/content/site.ts`, following `data-model.md` for `HeaderDestination.label`, `HeaderDestination.destination`, `HeaderDestination.order`, `HeaderDestination.active`, `HeroAction.label`, `HeroAction.destination`, and `HeroAction.role`
- [X] T010 [US2] Update `src/App.tsx` to render Home, Services, Solutions, About, and Insights plus a distinct Get in Touch link to `#contact`; preserve active-section and keyboard behavior in the existing Header
- [X] T011 [US2] Style the Get in Touch header action and keep primary navigation readable at desktop widths in `src/styles/index.css`

**Checkpoint**: Header links and both calls to action reach their matching existing page sections.

## Phase 5: User Story 3 - Use the Hero on Mobile or with Motion Disabled (Priority: P2)

**Goal**: Keep the header, hero content, visual, and actions readable and usable on narrow screens
and with reduced motion enabled.

**Independent Test**: At 320px, 375px, 768px, 1024px, and 1440px widths with reduced motion
enabled, verify that the menu opens and closes where applicable, the headline and service action
remain visible, the visual does not overlap content, and the page has no horizontal overflow.

### Tests for User Story 3

- [X] T012 [P] [US3] Add unit coverage for narrow-layout content visibility, unchanged hero actions with reduced motion, and copy/action availability when the visual is unavailable in `src/test/App.test.tsx`
- [X] T013 [P] [US3] Add browser tests at 320px, 375px, 768px, 1024px, and 1440px for menu operation where applicable, hero wrapping, zero horizontal overflow, and reduced-motion behavior in `tests/e2e/hero.spec.ts`

### Implementation for User Story 3

- [X] T014 [US3] Add mobile/tablet stacking, safe headline sizing, visible header CTA/menu controls, and reduced-motion-safe hero rules in `src/styles/index.css`, honoring `MotionPreference.reducedMotion` from `data-model.md`

**Checkpoint**: Mobile and reduced-motion visitors can read the message and reach every required
destination without relying on visual effects.

## Phase 6: Polish and Cross-Cutting Validation

**Purpose**: Run the documented checks and record measured outcomes.

- [X] T015 Run `npm test` and record actual unit-test results in `specs/003-inforverse-hero/quickstart.md`
- [X] T016 Run `npm run test:e2e` and record actual desktop/mobile and accessibility results in `specs/003-inforverse-hero/quickstart.md`
- [X] T017 Run `npm run build`, verify it completes without errors, and record the result in `specs/003-inforverse-hero/quickstart.md`

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No additional setup is required.
- **Foundational (Phase 2)**: No separate blocking infrastructure is required.
- **User Story 1 (Phase 3)**: Starts immediately; creates the hero content and markup baseline.
- **User Story 2 (Phase 4)**: Follows User Story 1 because both stories update the shared `src/App.tsx`, `src/content/site.ts`, and `src/styles/index.css` files.
- **User Story 3 (Phase 5)**: Follows User Stories 1 and 2 to validate the completed hero and header together.
- **Polish (Phase 6)**: Depends on all three stories.

### User Story Dependencies

- **User Story 1 (P1)**: No feature-story dependency; independently delivers the hero message and Services action.
- **User Story 2 (P1)**: Builds on the existing header and hero page, but its tasks follow User Story 1 to avoid conflicting edits to shared files.
- **User Story 3 (P2)**: Depends on the completed hero and header behaviors from User Stories 1 and 2.

### Parallel Opportunities

- In User Story 1, T001 and T002 can be authored in parallel. After tests, T003, T004, and T006 work in separate files; T005 integrates content and visual after T003/T004.
- In User Story 2, T007 and T008 can be authored in parallel after User Story 1. T009 and T011 touch separate files; T010 integrates the configured navigation.
- In User Story 3, T012 and T013 can be authored in parallel after User Story 2; T014 implements the responsive behavior in its own phase.
- User stories remain sequential because their implementations share the Header/Hero file and stylesheet.

## Parallel Example: User Story 1

```text
Before implementation, author both tests:
Task: T001 Unit tests in src/test/App.test.tsx
Task: T002 Browser test in tests/e2e/hero.spec.ts

After tests, work in separate files:
Task: T003 Configure hero content in src/content/site.ts
Task: T004 Create ConnectedWorldVisual in src/components/hero/ConnectedWorldVisual.tsx
Task: T006 Add desktop hero styling in src/styles/index.css

Then integrate the content and visual in src/App.tsx (T005).
```

## Parallel Example: User Story 2

```text
After User Story 1:
Task: T007 Add header unit coverage in src/test/App.test.tsx
Task: T008 Add header browser coverage in tests/e2e/hero.spec.ts

After tests:
Task: T009 Update header configuration in src/content/site.ts
Task: T011 Style the header contact action in src/styles/index.css

Then integrate the configuration in src/App.tsx (T010).
```

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Reuse existing project setup and dependencies.
2. Write and verify the User Story 1 tests fail before implementation.
3. Implement the responsive hero content, vector visual, and Services action.
4. **Stop and validate** User Story 1 independently.

### Incremental Delivery

1. Complete User Story 1 and validate the hero's primary message and service action.
2. Add User Story 2's header destinations and Get in Touch action; validate keyboard and pointer navigation.
3. Add User Story 3's responsive and reduced-motion behavior.
4. Run all quickstart checks and record actual results in `specs/003-inforverse-hero/quickstart.md`.

## Phase 7: Reference-Aligned Pure-SVG Revision (2026-12-30)

The earlier completed tasks describe the previous functional implementation, not visual fidelity.
The requester approved a pure-SVG approximation of the photographic globe. No pixel-identical claim
is authorized. Preserve the approved logo and downstream sections; report their reference differences.

- [X] T018 Reconcile research, interaction contract, and validation instructions with the approved SVG exception and stricter reference-comparison requirements.
- [X] T019 Add and run failing unit/browser checks for three desktop headline lines, the Scroll cue, pure-SVG geography/network detail, and native-frame geometry.
- [X] T020 Replace the wireframe with a detailed cropped SVG globe, geographic landforms, deterministic city lights, atmospheric shading, curved connections, glowing nodes, and reduced-motion-safe GSAP animation.
- [X] T021 Match header/hero desktop composition, copy hierarchy, outlined service CTA, rounded contact CTA, centered mouse cue, and angular transition; retain mobile reflow, approved logo, and downstream content.
- [X] T022 Run unit, browser, accessibility, and production-build checks; capture native-size and responsive screenshots plus reference overlay/difference evidence, and record actual results and known mismatches.

Execution order: T018, T019, T020, T021, T022. T020 and T021 may not be accepted without T022.

## Phase 8: Approved Site-Wide 80% Density

The requester explicitly selected the entire website. This changes presentation scale, not content.

- [X] T023 Add a failing 80% density check and implement a shared scale for site dimensions, typography, and spacing, preserving full-width layout, readable text minimums, and usable controls; adapt scale-dependent hero/footer assertions.
- [X] T024 Re-run unit, browser, accessibility, and production-build checks; capture the scaled layouts and reference differences, and record results with the approved scope/visual exceptions.

T023 follows T021; T022 and T024 share final validation evidence for the updated presentation.

## Phase 9: Logo-Proportional Header (2026-12-30)

The requester supplied the full homepage reference and asked to retain the current logo intact,
resizing the header around it. The current approved logo is a 195 x 87 landscape image; earlier
notes about a white-backed square describe the previous asset and no longer apply.

- [X] T025 Add and run a failing browser regression check for complete, undistorted logo sizing, balanced header padding, vertically centered controls, mobile menu anchoring, and hero clearance.
- [X] T026 Correct intrinsic image dimensions and remove the old square-image cropping/negative offsets; derive responsive header, menu, hero clearance, and anchor offsets from the intact logo while retaining 80% site density.
- [X] T027 Run unit/browser/build validation, inspect desktop/mobile screenshots against the supplied homepage reference, and record current results without claiming photographic globe identity.

Execution order: T025, T026, T027. No logo asset modification or downstream redesign is authorized.
