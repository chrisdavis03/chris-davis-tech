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
