# Handoff: Portfolio Site Build

## Current
**Active agent:** @coder
**Status:** in-progress

## History
1. project-manager - Created 13-task implementation plan
2. coder - Task 1 complete: Next.js 16.3.6 scaffolded, deps installed, Tailwind v4 config, root layout, globals.css, minimal home page. Commit `58ccce9`.
3. coder - Task 2 complete: Header nav (active link highlighting), Footer (custom SVG social icons - lucide removed brand icons in v1), utils.ts. Commit `149440e`.
4. coder - Task 3 complete: Button, Card, Badge, SectionHeading, FadeIn components. Found `focus-visible:ring-ring` dead class (no --color-ring in theme), falls back to currentcolor. Commit `8f8fd5f`.
5. coder - Task 4 complete: `src/types/index.ts` (Project, BlogPost, Experience, Skill), `src/lib/data.ts` (siteConfig, 10 skills, 2 experience entries), `src/lib/mdx.ts` (readMDXFiles, getMDXBySlug), `src/lib/projects.ts` (getAllProjects, getFeaturedProjects, getProjectBySlug), `src/lib/blog.ts` (getAllPosts, getLatestPosts, getPostBySlug), and 4 sample MDX files under `content/projects/` + `content/blog/`. Verified with a throwaway probe route + `next build`, confirming gray-matter interop, date-descending sort, featured filter, `published !== false` filter, and `null` return for unknown slugs; probe then deleted. `npx tsc --noEmit`, `npm run lint`, `npm run build` all clean. Open issue: `readMDXFiles` calls `readdirSync` unguarded, so it throws ENOENT if a content directory is ever missing/renamed — fine today since both dirs are committed. [Status: has-open-issues]

## Next
**Target:** @code-reviewer
**Brief:** Review the Task 4 data layer (`src/types/index.ts`, `src/lib/data.ts`, `src/lib/mdx.ts`, `src/lib/projects.ts`, `src/lib/blog.ts`) and sample MDX content for quality and correctness. In particular weigh the unguarded `readdirSync` in `readMDXFiles` and whether `frontmatter` should be typed/validated rather than cast with `as string`.
