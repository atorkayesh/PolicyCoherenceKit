# Landing Page At `/`, The Toolkit At `/toolkit`

**Status:** Accepted
**Date:** 8 December, 2026
**Deciders:** Youpele Michael (owner), Claude Code

## Decision

The web app's home page (`/`) is a landing page that explains the Policy Coherence Kit. The assessment
flow (the "toolkit") lives at `/toolkit` with the same `?step=` search parameter. A link to `/` that carries
a `step` (`/?step=policies`) is redirected to `/toolkit` with the same step, so links from before the move
keep working. Every "Open the toolkit" control links to `/toolkit`; the logo links to `/`.

The landing preview (sample matrix and network) is fixed, clearly labelled illustrative data written out in
`constants/landing.constants.ts`. It is decoration, not a result, so it does not break the rule that the API
computes every value. The landing page does not load ECharts.

## Context

Visitors landed directly on the first question of the flow with no explanation of the method, the rating
scale or the results. A design mockup with a hero, an illustrative preview and "Why it matters", "How it
works" and FAQ sections was supplied. DEMATELab gets the same split with its tool at `/lab`.

## Alternatives Considered

- **`/workspace` in both apps:** neutral and shared, but the owner preferred names that fit each product.
- **`/kit`, `/tool`, `/app`:** `/kit` reads oddly as a button ("Open the kit"), `/tool` is generic and
  singular, `/app` is developer jargon when the whole site is the app.
- **Keep the flow at `/` and put the landing page elsewhere:** first-time visitors would still start
  without context.

## Consequences

- Flow components navigate with `from: "/toolkit"`; tests that build a router use `/toolkit`.
- The answers stay in the in-memory store, so moving between `/` and `/toolkit` inside the app keeps them;
  a reload still starts over (see the one-project-per-browser-session decision).
- The header shows the section links and the toolkit button on `/` only.
- Landing copy must stay true to the app's behaviour (privacy, AI keys, import format, minimums).

## Related Work

- Plan: [Landing Page and Toolkit Route](../plans/2026-12-08-landing-page-and-toolkit-route-plan.md)
- Decision: [One Project Per Browser Session](./2026-11-18-one-project-per-browser-session.md)
