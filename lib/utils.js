import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateString) {
  const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
  return new Date(dateString).toLocaleDateString(undefined, options);
}

// YYYY-MM-DD in the user's own time zone; toISOString() can give the day before or after.
export const localDay = (date = new Date()) => new Date(date).toLocaleDateString('en-CA');
