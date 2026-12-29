import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind CSS classes safely, deduping conflicts.
 * Senior-standard utility used across all UI components.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Formats a number with fixed decimals, stripping trailing zeros.
 */
export function formatNumber(value: number, decimals = 2): string {
  return value.toFixed(decimals).replace(/\.?0+$/, "");
}

/**
 * Formats kilograms CO2e for display with the unit.
 */
export function formatCo2e(kg: number, decimals = 2): string {
  const sign = kg < 0 ? "−" : "";
  return `${sign}${formatNumber(Math.abs(kg), decimals)} kg CO2e`;
}

/**
 * Capitalizes the first letter of a string.
 */
export function capitalize(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Converts a snake_case or kebab-case string to Title Case.
 */
export function toTitleCase(str: string): string {
  return str
    .replace(/[_\-]+/g, " ")
    .split(" ")
    .map((word) => capitalize(word.toLowerCase()))
    .join(" ");
}

/**
 * Truncates text to a max length with an ellipsis.
 */
export function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max)}…`;
}

/**
 * Generates a stable short id for list items when no key exists.
 */
export function makeId(prefix = "id"): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 11)}`;
}

/**
 * Sleeps for a given number of milliseconds (useful for mocking/staging).
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
