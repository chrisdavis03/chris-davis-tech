# Handoff: Portfolio Site Build

## Current
**Active agent:** @coder
**Status:** in-progress

## History
1. project-manager - Created 13-task implementation plan
2. coder - Task 1: Next.js 16.3.6 scaffolded. Commit `58ccce9`.
3. coder - Task 2: Header nav + Footer with custom SVG icons. Commit `149440e`.
4. coder - Task 3: Button, Card, Badge, SectionHeading, FadeIn. Commit `8f8fd5f`.
5. coder - Task 4: Types, data layer, MDX utilities, sample MDX content. Verified with probe route. Commit `f1afc1a`.
6. coder - Task 5: `src/components/home/{Hero,FeaturedProjects,LatestPosts,SkillsOverview}.tsx` + `page.tsx` assembly. **Fixed a spec bug:** the given `new Date(post.date).toLocaleDateString(...)` rendered blog dates one day early (frontmatter `2024-07-01` → "June 30, 2024") because date-only ISO strings parse as UTC midnight but format in local time — wrong in every TZ west of UTC and a latent hydration mismatch. Added `formatDate()` to `src/lib/utils.ts` (pins `timeZone: "UTC"`, verified across 6 timezones) and used it in `LatestPosts`, plus a `dateTime` attr on `<time>`. **Tasks 6-8 must use `formatDate()` for any frontmatter date** — do not re-inline `toLocaleDateString`. tsc/lint/build clean, `/` prerenders static, verified via dev server with content assertions.

## Next
**Target:** @code-reviewer
**Brief:** Review Task 5 (`src/components/home/*`, `page.tsx`, `formatDate` in `src/lib/utils.ts`). Confirm the `formatDate` UTC fix is right and check that Tasks 6-8 reuse it. Also weigh two pre-existing nits surfaced here: `FeaturedProjects`/`LatestPosts` have no empty state (an empty `grid`/`space-y-4` still renders a bare heading), and the Home/contact CTAs link to `/projects` and `/contact`, which are nav items with no route yet (404 until their tasks land).
