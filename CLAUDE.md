# Mithun Raju Portfolio — Build Instructions

## Content source rules

- Public case-study copy comes only from `projects/<project>/web/*.md`.
- Never publish or auto-import `projects/<project>/master/*`.
- Do not invent metrics, quotes, company names, or impact claims.
- If a figure is missing from the web draft, omit it or mark it as pending approval.
- Visual placeholders in the source Markdown should become reconstructed visuals (dot diagrams, real screens in `ArtboardFigure` / `BrowserMockup`) — never pretend screenshots are real.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS v4 with CSS variables
- Each case study is a page at `src/app/work/<slug>/page.tsx` built from the `CaseStudy` template, with its Summary view in `summary.tsx` beside it
- `projects/<project>/web/*.md` remains the approved source drafts — not auto-imported at runtime
- Vercel for hosting on `mithunraju.in`
- No CMS in v1

## Visual brief

Editorial Systems / Digital Product Lab:

- Light-first cool stone / off-white base, near-black type
- One restrained accent (ink teal)
- Typography-led brand: serif display + readable sans + mono metadata
- System Map motif: Before → Intervention → After
- No purple gradients, glow effects, fake-terminal aesthetic, or animation for its own sake
- Respect `prefers-reduced-motion`

## Accessibility

- WCAG AA contrast
- Keyboard navigation and visible focus
- Semantic landmarks and headings
- Meaningful alt text on media

## Component conventions

Build pages only from the kit: the components in `src/components` that the design system page (`/components`) lists. That list is generated from the code (`src/lib/kit.ts`); give any new component a one-line purpose in `src/content/kit.ts` and a live example on the page.
Delete a component when no page uses it any more; don't keep unused patterns.
Keep project facts in `src/content/projects.ts`; case-study narratives live in each case study's `page.tsx` and `summary.tsx`, drafted from `projects/<project>/web/*.md`.
