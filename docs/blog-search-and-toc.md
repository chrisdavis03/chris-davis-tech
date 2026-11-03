# Blog search, tag filtering, and table of contents

Reference for the two user-visible blog features: filtering on `/blog` and
the sticky table of contents on post pages. Authoring rules for headings
live in [`publishing-blog-post.md`](publishing-blog-post.md).

## What users see

### `/blog` index

`src/app/blog/page.tsx` renders `BlogIndex` (a client component) inside a
`Suspense` boundary — `useSearchParams` requires one for prerendering.

- A search box and one chip per distinct tag across listed posts.
- A result count (`role="status"`) and a **Clear filters** button whenever
  a filter is active.
- Filtering runs client-side over `getAllPosts()` (published posts only):
  - **Search:** case-insensitive substring match against title, description,
    and tags.
  - **Tags:** multiple selected tags are OR'd — a post matches if it has any
    one of them.
  - **Search + tags:** AND — both must match.
- The URL is the source of truth: back/forward and shared links restore the
  exact filtered view. The input mirrors `q` in local state so an in-flight
  `router.replace` can't eat keystrokes.
- There is deliberately no per-card entrance animation — re-rendering on
  each keystroke would restart it for the whole list.

### Post pages

`src/app/blog/[slug]/page.tsx` extracts headings with `getTableOfContents`
(`src/lib/toc.ts`) and, when any exist, renders a sticky **Contents** nav
(`TableOfContents.tsx`) in a sidebar on `lg` and wider. The two-column grid
is applied only when a TOC exists, so posts without `##`/`###` headings
(all current ones) stay full width with no empty gutter. Below `lg` the
sidebar is hidden.

Heading anchor ids are stamped at render time by the `rehypeHeadingIds`
plugin in `src/components/mdx/MDXContent.tsx`, on every rendered `h2`/`h3`.

## URL parameter contract

| Param | Form    | Meaning                                                                            |
| ----- | ------- | ---------------------------------------------------------------------------------- |
| `q`   | single  | Search text. Trimmed and lowercased before matching; removed from the URL when cleared. |
| `tag` | repeatable | `?tag=a&tag=b`. Exact (case-sensitive) match against frontmatter tags.          |

- Writes go through `router.replace(pathname + "?…", { scroll: false })`,
  not `push`, so a typing session doesn't pile up history entries.
- **Clear filters** replaces with the bare pathname (drops both params).
- A whitespace-only query stays in the URL (the raw value is truthy) but is
  inert: after trimming it matches everything and doesn't count as an active
  filter, so **Clear filters** stays hidden.
- `tag` matching is exact while `q` is case-insensitive — a hand-written
  `?tag=FFmpeg` won't match the tag `ffmpeg`. Chips always match because
  they're generated from the posts' own tags.

## Slugger consistency (`toc.ts` ↔ `rehypeHeadingIds`)

TOC hrefs and rendered heading ids come from two independent passes:

1. `getTableOfContents` scans the raw MDX source line by line.
2. `rehypeHeadingIds` walks the compiled hast tree.

Both call `createSlugger()` from `src/lib/utils.ts`, which slugifies text
and appends `-1`, `-2`… to repeated slugs **in the order encountered**.
Each pass owns its own slugger instance, so agreement is structural, not
guaranteed: both must see the same headings in the same order.

Why it matters: a TOC entry is a `#fragment` link, and it only works if its
id equals the id stamped on the heading. If the two sides diverge — one
changed its slug rules, or one counts a heading the other doesn't — the link
lands on the wrong id or nothing at all. Because the dedupe counters are
positional, **every duplicate after the divergence point** is off by the
same drift. It fails silently: no build error, just a stale anchor.

Keep both files' comments in step with the code if you touch either side.
What each side can and can't see is covered under Known limitations below.

## Known limitations

- **Line-based TOC scanner.** `getTableOfContents` assumes ATX `##`/`###`
  at line start in top-level prose. Setext headings, headings nested in list
  items, and `#`/`####`+ are invisible to it — but `rehypeHeadingIds` still
  assigns them ids and still advances its dedupe counter, so on such a post
  a TOC entry can be missing and a duplicate's `-1` suffix can disagree with
  the rendered id (stale anchor; rendering itself is unaffected). Fences are
  tracked by opening character (backticks vs tildes) only; mismatched
  open/close lengths aren't detected.
- **Heading text divergence.** TOC labels come from a regex strip of inline
  markdown (links, code, bold, italic); render-side ids come from extracted
  hast text. Entities or JSX inside a heading can make the two slug inputs
  differ even for ATX-in-prose headings.
- **Whitespace-only `q` leaves an inert URL param** (see contract above).
- **One `router.replace` per keystroke, no debounce** — a URL write and
  re-render on every character. No history spam (it's a replace), but add a
  debounce if the post list ever gets large enough for it to show.
