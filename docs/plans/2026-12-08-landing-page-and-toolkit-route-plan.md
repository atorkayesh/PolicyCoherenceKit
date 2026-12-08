# Landing Page and Toolkit Route

**Date:** 8 December, 2026
**Status:** Implemented
**Owner:** Claude (implementer), reviewed by Youpele Michael

## Summary

The web app opens straight into the assessment flow. This plan adds a landing page at `/` that explains
what the Policy Coherence Kit does, and moves the assessment flow (the "toolkit") to `/toolkit`. The landing
page follows the supplied mockup (hero with an illustrative interaction matrix, "Why it matters", "How it
works", FAQ) but uses the app's own tokens, Manrope font and shadcn components. Old `/?step=…` links keep
working by redirecting to `/toolkit?step=…`.

## Related Work

- Mockup: supplied by the user in the planning conversation (hero "See how policies work together.").
- Decision: [One project per browser session](../decisions/2026-11-18-one-project-per-browser-session.md)
  (answers live only in the in-memory store, so moving between `/` and `/toolkit` inside the app keeps
  them, a full reload does not).
- Decision: [Warm-white variant of the ice2kg theme](../decisions/2026-11-18-warm-white-variant-of-the-ice2kg-theme.md)
  (all colours come from these tokens; text pairs keep WCAG AA).
- Decision (new): [Landing page at `/`, toolkit at `/toolkit`](../decisions/2026-12-08-landing-page-and-toolkit-route.md).
- The same change is made in DEMATELab with the tool at `/lab` (separate repository and thread).
- Issue or merge request: none identified; the work came from a design conversation.

## Problem

`apps/web/src/routes/index.tsx` renders `FlowShell`, so first-time visitors land on "What is this project
called?" with no explanation of the method, the rating scale or what they will get. There is no place
for product context, documentation links or an FAQ.

## Goals

- `/` shows a landing page matching the mockup's layout and hierarchy in the app's own theme.
- `/toolkit` shows the existing assessment flow with identical behaviour (steps, `?step=`, history,
  redirects, Start over, workbook start, results).
- `/?step=<id>` redirects to `/toolkit?step=<id>` (bookmarks and shared links keep working).
- Every "Open the toolkit" control links to `/toolkit`; the logo links to `/`.
- Navigating `/` ↔ `/toolkit` inside the app keeps the loaded project (no store reset).
- The hero preview has two working tabs: "Interaction matrix" (sample 4×4 matrix on the real 7-point
  scale with the app's rating colours) and "Policy network" (small SVG network). Both are labelled
  illustrative.
- "Why it matters", "How it works" and "FAQ" sections exist and are the targets of the header links.

## Non-Goals

- No API changes, no maths changes, no parity fixture changes.
- No change to the assessment flow's steps, texts or behaviour.
- No persistence of answers (still one project per browser session).
- No ECharts on the landing page (the preview is a lightweight static SVG/grid, so the chart chunk is
  not loaded for visitors who only read the landing page).

## Current State

- `apps/web/src/routes/index.tsx:6-10` mounts `FlowShell` at `/` with `flowSearchSchema`
  (`interfaces/project.interface.ts:40-42`, `step` optional).
- `FlowShell.tsx:65-83` reads `useSearch({ from: "/" })`, navigates with `useNavigate({ from: "/" })`
  and redirects with `<Navigate to="/" …>`. `StartOverButton.tsx:14` and `WorkbookStartAction.tsx:27`
  also use `from: "/"`.
- `components/general/AppLayout.tsx` wraps every page in `AppHeader` (logo + name linking to `/`) and
  `AppFooter`; `routes/__root.tsx` renders it for all routes.
- `NotFound.tsx` links to `/` with "Go to the assessment".
- Tests: `FlowHistory.test.tsx:22-33` builds a real router with the flow at `/`; `FlowShell.test.tsx`
  mocks the router hooks (path-agnostic).
- Theme: `styles.css` already uses the mockup's ink (`#023d6b`) and warm white (`#faf8f4`); rating
  colours are `--rating-*` tokens mapped in `constants/theme.constants.ts:5-13`.

## Phases

### Phase 1: Move the flow to `/toolkit`

- Add `routes/toolkit.tsx` (same `validateSearch`, `PAGE_TITLES.TOOLKIT`, `component: FlowShell`).
- Change `from: "/"` / `to="/"` in `FlowShell`, `StartOverButton`, `WorkbookStartAction` to `/toolkit`.
- `routes/index.tsx`: keep `flowSearchSchema`; `beforeLoad` throws `redirect({ to: "/toolkit", search })`
  when `step` is present; otherwise render the landing page.
- Regenerate `routeTree.gen.ts` (`pnpm run generate-routes`, or the dev server's generator).
- Update `FlowHistory.test.tsx` to the `/toolkit` path.
- Exit: the flow works at `/toolkit`; `/?step=policies` lands on `/toolkit?step=policies`.

### Phase 2: Header and layout

- `AppHeader`: logo still links to `/`. On `/` only, show the anchor links (Why it matters, How it works,
  FAQ; hidden below `md`) and the primary "Open the toolkit →" button. Other pages keep the logo only.
- `NotFound`: link text becomes "Go to the home page" (to `/`).
- Texts in `constants/layout.constants.ts` (`PAGE_TITLES.TOOLKIT`, header labels).

### Phase 3: Landing page

- `components/page-specific/landing/`: `LandingPage`, `LandingHero`, `PreviewCard`, `PreviewMatrix`,
  `PreviewNetwork`, `LandingStrip`, `LandingSection` (shared frame), `WhyItMattersSection`,
  `HowItWorksSection`, `FaqSection`; each ≤ 300 lines. The `/?step=` redirect lives in
  `utils/toolkit-redirect.utils.ts` so it can be tested with a real router.
- `constants/landing.constants.ts`: all landing texts and the fixed illustrative sample (cells hold
  rating labels, so the browser derives nothing; colours come from `RATING_TOKENS`).
- Preview tabs use the shadcn `Tabs` component. FAQ uses native `<details>` (no new dependency).
- Copy: derived from the README and the app's real behaviour; second person, no overstated claims.

### Phase 4: Docs

- Decision record for the route split. Update `apps/web/AGENTS.md` (routes) and `apps/web/README.md`
  only where they describe `/` as the flow (the root `README.md` does not).

## Risks And Decision Gates

- Links into `/` with `step` must redirect, not render the landing page. Covered by a test.
- The landing copy states facts about privacy and keys; each claim must match the code (no answers
  stored; AI keys sent per request and cleared; Excel import format).
- "Documentation ↗" points to the public GitHub README (`https://github.com/atorkayesh/PolicyCoherenceKit`),
  the only public remote. Confirm with the user.

## Testing And Validation

- Unit/component: landing renders the hero heading, CTA links to `/toolkit`, preview tabs switch;
  `/?step=x` redirects to `/toolkit?step=x` (real memory router); FlowHistory on `/toolkit`.
- Existing suites unchanged and passing (`theme-contrast`, `repository-rules`, flow tests).
- Commands: `just format`, `just check-web` (format check, lint, typecheck, tests, build), `just check-api`.
- Manual: `/` and `/toolkit` in a browser at desktop and mobile widths; start a project, go home,
  come back, the answers remain.

### Validation results (8 December, 2026)

- `just format`, `just check-web` (Biome format check, lint, `tsc`, Vitest: 51 files, 210 tests) and
  `just check-api` (167 passed, 1 skipped) passed; `pnpm run build` in the web container passed.
- Manual (agent-browser, 1280×800 and 390×844): landing hero, both preview tabs, sections and FAQ render;
  `/?step=decision-makers` ended on `/toolkit` (then the flow's own redirect to the first unanswered
  step); a project name entered in the toolkit was still there after going to `/` and back.

## Acceptance Criteria

- `/` shows the landing page; `/toolkit` shows the unchanged flow.
- `/?step=policies` ends at `/toolkit?step=policies`.
- All CTAs reach `/toolkit`; header anchors scroll to their sections.
- Store survives `/` ↔ `/toolkit` client navigation.
- `just check-web` and `just check-api` pass; every file ≤ 300 lines.

## Open Questions

- Is the GitHub README the right "Documentation" target, or should it be a JuGit or institute page?
- Review of the drafted "Why it matters", "How it works" and FAQ copy.
