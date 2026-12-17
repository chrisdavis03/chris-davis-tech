# Publishing a Blog Post

A short procedure for adding an article to the `/blog` section of this site.

Posts are plain MDX files in `content/blog/`. There is no CMS, no admin UI, and
no database — the files you commit are the site.

## 1. Create the file

Create `content/blog/<slug>.mdx`.

The filename **is** the URL: `content/blog/deploying-with-github-actions.mdx`
becomes `/blog/deploying-with-github-actions`. Use lowercase kebab-case, and
pick the slug carefully — renaming the file later changes the URL (there are no
redirects).

## 2. Add frontmatter

Every post starts with a YAML frontmatter block:

```yaml
---
title: "Deploying with GitHub Actions"
description: "How to ship a Next.js site on every push to main."
date: "2026-10-26"
tags: ["Next.js", "CI"]
published: true
---
```

| Field         | Required | Notes                                                                                                                          |
| ------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `title`       | yes      | Rendered as the page `<h1>` and the browser title. Searched on `/blog`.                                                         |
| `description` | no       | Shown on the `/blog` listing card and as the meta description; omitted means no card text and no meta description. Searched on `/blog`. |
| `date`        | yes      | `"YYYY-MM-DD"`. Drives sort order (newest first) and the `<time>` tag. A missing date fails the build.                          |
| `tags`        | no       | Array of strings. Omit entirely if you have none. Generates the filter chips on `/blog` and is included in search.              |
| `published`   | no       | `false` hides the post from listings. Defaults to published.                                                                    |

Search on `/blog` matches case-insensitively against `title`, `description`,
and `tags`; the tag chips are built from the tags of all listed posts.

## 3. Write the body

Everything after the frontmatter is the article body. It is rendered by
`src/components/mdx/MDXContent.tsx`.

- **Start sections at `##`.** The frontmatter `title` is already the `<h1>`, so
  the body begins at level 2.
- **GitHub Flavored Markdown** is enabled: tables, strikethrough, task lists,
  blockquotes, and horizontal rules all work.
- **Code blocks:** fence with a language to get Shiki syntax highlighting
  (theme: `github-dark`):

  ````md
  ```ts
  const slug = file.replace(/\.mdx$/, "")
  ```
  ````

  A fence with no language renders as plain unstyled code.
- **Links:** internal paths (`/projects`) stay on the site; external URLs
  (`https://…`) open in a new tab.
- **Headings:** `h1`–`h3` are styled; deeper levels fall back to browser
  defaults. `##`/`###` headings also populate the sticky table of contents
  on the post page — see
  [Headings and the table of contents](#headings-and-the-table-of-contents).

## 4. Preview locally

```bash
npm run dev
```

Then check:

1. `http://localhost:3000/blog` — your post appears, in the right date order,
   with the correct description and tags. Search or toggle a tag: the list
   narrows, the URL picks up `?q=`/`?tag=`, and reloading or sharing that
   URL restores the same view.
2. `http://localhost:3000/blog/<slug>` — the body renders, code blocks are
   highlighted, and the browser tab shows your title/description. If you
   added `##`/`###` headings, a **Contents** sidebar shows on wide windows;
   click each entry and confirm it lands on its heading (repeated headings
   get `-1` suffixes).
3. The homepage — the "latest posts" strip picks up your post if it is among
   the three newest.

## 5. Verify and ship

```bash
npm run lint
npm run build
```

The build statically generates every post via `generateStaticParams`, so a
malformed MDX file or a missing `date` (which throws while formatting)
fails the build rather than deploying broken. A missing `title` crashes the
`/blog` search at runtime; a missing `description` just leaves the card and
meta empty. Commit the new `.mdx` file and push.

## Caveats

- **`published: false` hides a post from the `/blog` listing and the homepage
  strip, but the direct URL still renders** — the flag is only checked when
  building the lists (`src/lib/blog.ts`). Do not treat it as access control.
- **Sort order comes from `date`, not filename or creation time.** A post dated
  `2024-01-01` added today still appears at the bottom of the list.
- **Tags are optional**; omit the key rather than passing an empty array.

## Headings and the table of contents

Post pages show a sticky **Contents** sidebar on `lg` and wider whenever the
body has `##`/`###` headings. Posts without them render full width with no
sidebar. For a heading to appear in the TOC it must be:

- **ATX and at line start:** `## Section` or `### Subsection`. Setext
  headings (text underlined with `===`) and headings nested in list items
  aren't seen by the TOC scanner — they still render and still get anchor
  ids, just no TOC entry.
- **Level 2 or 3 only:** the frontmatter `title` is the `<h1>`, so start the
  body at `##`. `#` and `####`+ never appear in the TOC.
- **Outside code fences:** `##` lines inside fenced code blocks are ignored.
- **Simple text:** inline markdown (`**bold**`, `` `code` ``, links) is
  stripped from the TOC label so it matches the rendered heading text.

Repeated heading text is fine: duplicate headings get `-1`, `-2`… anchor
suffixes in document order, so each one links to its own section.

Rule of thumb: `##` for major sections, `###` for subsections, ATX syntax in
top-level prose — and the TOC will match the rendered page exactly. The URL
params, slugger mechanics, and known edge cases behind this are documented
in [`blog-search-and-toc.md`](blog-search-and-toc.md).
