import { type ClassValue, clsx } from "clsx"

/**
 * Compose class names conditionally, dropping any falsy values.
 *
 * Keeps conditional Tailwind classes readable at the call site instead of
 * hand-rolling template literals:
 *
 *   cn("text-sm", isActive && "font-medium")
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

/**
 * Format a frontmatter date for display, e.g. "July 1, 2024".
 *
 * Frontmatter dates are calendar dates ("2024-07-01"), not instants. Per the
 * ISO 8601 spec `new Date("2024-07-01")` parses as UTC midnight, but
 * `toLocaleDateString` formats in the *local* timezone — so in any timezone
 * west of UTC it renders a day early ("June 30, 2024") and disagrees with a
 * client in a timezone east of UTC. Pinning the formatter to UTC round-trips
 * the original parse and keeps server and client output identical.
 */
export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  })
}

/**
 * Format a month-precision date for display, e.g. "January 2023".
 *
 * Employment records only record a month ("2023-01"), not a day. Passing one
 * of those to {@link formatDate} would render "January 1, 2023" — asserting a
 * start day the data never contained, which reads as a fabricated fact on a
 * resume timeline. Dropping `day` keeps the output at the precision the source
 * actually has. The UTC pin still matters for the same reason as above:
 * `new Date("2023-01")` is UTC midnight, so formatting in a timezone west of
 * UTC would otherwise slide back into the previous month.
 */
export function formatMonthYear(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    timeZone: "UTC",
  })
}
