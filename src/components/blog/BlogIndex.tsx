"use client"

import { useState } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import type { BlogPost } from "@/types"
import { cn } from "@/lib/utils"
import { BlogCard } from "./BlogCard"

interface BlogIndexProps {
  posts: BlogPost[]
}

/**
 * Search + tag filtering for the blog index, with the URL as the source of
 * truth for filtering: `q` and repeatable `tag` params are read straight
 * from useSearchParams on every render, so back/forward and shared links
 * restore the exact filtered view. Updates go through router.replace (not
 * push) so a typing session doesn't pile up history entries. The input
 * itself mirrors `q` in local state — see below.
 *
 * No per-card FadeIn here on purpose — re-rendering on each keystroke would
 * re-trigger the entrance animation for the whole list.
 */
export function BlogIndex({ posts }: BlogIndexProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const query = searchParams.get("q") ?? ""
  const selectedTags = searchParams.getAll("tag")
  // A whitespace-only query matches everything (needle is trimmed below), so
  // it must not light up "Clear filters" either.
  const filtersActive = query.trim() !== "" || selectedTags.length > 0

  // Local mirror of `q` drives the input: controlled straight from
  // searchParams, a keystroke could be clobbered when the in-flight
  // router.replace re-renders with the previous URL. The prevQuery check is
  // React's adjust-state-during-render pattern (an effect's setState trips
  // react-hooks/set-state-in-effect): it re-syncs the mirror when `q` moves
  // without an onChange — back/forward or an externally shared link.
  const [inputValue, setInputValue] = useState(query)
  const [prevQuery, setPrevQuery] = useState(query)
  if (prevQuery !== query) {
    setPrevQuery(query)
    setInputValue(query)
  }

  const allTags = Array.from(new Set(posts.flatMap((p) => p.tags))).sort()

  function replaceParams(params: URLSearchParams) {
    const qs = params.toString()
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
  }

  function setQuery(value: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (value) params.set("q", value)
    else params.delete("q")
    replaceParams(params)
  }

  function toggleTag(tag: string) {
    const params = new URLSearchParams(searchParams.toString())
    const next = selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag]
    params.delete("tag")
    next.forEach((t) => params.append("tag", t))
    replaceParams(params)
  }

  const needle = query.trim().toLowerCase()
  const filtered = posts.filter((post) => {
    const matchesQuery =
      needle === "" ||
      post.title.toLowerCase().includes(needle) ||
      post.description.toLowerCase().includes(needle) ||
      post.tags.some((tag) => tag.toLowerCase().includes(needle))
    // Multiple selected tags are OR'd: any one match is enough to include.
    const matchesTags =
      selectedTags.length === 0 ||
      selectedTags.some((tag) => post.tags.includes(tag))
    return matchesQuery && matchesTags
  })

  return (
    <div>
      <div className="space-y-3">
        <div>
          <label htmlFor="blog-search" className="sr-only">
            Search posts
          </label>
          <input
            id="blog-search"
            type="search"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value)
              setQuery(e.target.value)
            }}
            placeholder="Search posts…"
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20"
          />
        </div>
        {allTags.length > 0 && (
          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label="Filter by tag"
          >
            {allTags.map((tag) => {
              const active = selectedTags.includes(tag)
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleTag(tag)}
                  className={cn(
                    "rounded-full px-2 py-0.5 text-xs transition-colors",
                    active
                      ? "bg-foreground text-background"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tag}
                </button>
              )
            })}
          </div>
        )}
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <p role="status">
            {filtered.length === 0
              ? "No posts match"
              : `${filtered.length} ${filtered.length === 1 ? "post" : "posts"}`}
          </p>
          {filtersActive && (
            <button
              type="button"
              onClick={() => router.replace(pathname, { scroll: false })}
              className="underline underline-offset-4 transition-colors hover:text-foreground"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>
      <div className="mt-6 space-y-6">
        {filtered.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  )
}
