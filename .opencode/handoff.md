# Handoff: Portfolio Site Build

## Current
**Active agent:** @coder
**Status:** in-progress

## History
1. project-manager - Created 13-task implementation plan
2. coder - Task 1 complete: Next.js 16.3.6 scaffolded, deps installed, Tailwind v4 config, root layout, globals.css, minimal home page. Commit `58ccce9`.
3. coder - Task 2 complete: Header nav (active link highlighting), Footer (custom SVG social icons - lucide removed brand icons in v1), utils.ts. Commit `149440e`.
4. coder - Task 3 complete: `Button` (3 variants, forwardRef), `Card`/`CardHeader`/`CardTitle`/`CardDescription`, `Badge`, `SectionHeading`, `FadeIn` (framer-motion client wrapper). `npx tsc --noEmit`, `npm run lint`, and `npm run build` all clean. Open issue: `focus-visible:ring-ring` in Button is a dead class - `--color-ring` is not defined in the `@theme` block, so Tailwind emits no rule for it. The focus ring still renders via Tailwind v4's `currentcolor` fallback, but not in the intended token color. Fix is to add `--color-ring` to `src/app/globals.css` `@theme`. [Status: has-open-issues]

## Next
**Target:** @code-reviewer
**Brief:** Review the five new shared UI components (Button, Card, Badge, SectionHeading, FadeIn) and decide whether to add a `--color-ring` token to globals.css so Button's focus ring uses a real color
