# Handoff: Portfolio Site Build

## Current
**Active agent:** @coder
**Status:** in-progress

## History
1. project-manager - Created 13-task implementation plan
2. coder - Task 1: Next.js 16.3.6 scaffolded. Commit `58ccce9`.
3. coder - Task 2: Header nav + Footer with custom SVG icons. Commit `149440e`.
4. coder - Task 3: Button, Card, Badge, SectionHeading, FadeIn. Commit `8f8fd5f`.
5. coder - Task 4: Types, data layer, MDX utilities, sample MDX content. Commit `f1afc1a`.
6. coder - Task 5: Home page with Hero, FeaturedProjects, LatestPosts, SkillsOverview. Fixed UTC date rendering bug. Commit `89ba439`.
7. coder - Tasks 6-8: MDX renderer (fixed rehype-pretty-code plugin tuple bug), projects pages, blog pages. Fixed pre props spread for Shiki. Commit `d7b96e0`.
8. coder - Tasks 9-11: About, Experience, and Contact pages. Added `formatMonthYear()` because `formatDate()` on the month-precision experience dates (`"2023-01"`) fabricated a day-1 ("January 1, 2023"). Reused existing `GithubIcon`/`LinkedinIcon` from `social-icons.tsx` instead of inlining duplicate SVG paths. Verified via `tsc`, `eslint`, and `next build` (all 3 routes prerender static).

## Next
**Target:** @code-reviewer
**Brief:** Review Tasks 9-11 (About/Experience/Contact pages + `formatMonthYear` helper) for quality, accessibility, and correctness
