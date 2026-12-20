import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Formats rupees with Indian digit grouping, e.g. 23940 -> "23,940". */
export function formatINR(n: number) {
  return n.toLocaleString("en-IN")
}
