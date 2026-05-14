/**
 * Tailwind CSS class merging utility.
 */
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges class values via {@link clsx} and resolves Tailwind CSS
 * utility conflicts via {@link twMerge}.
 *
 * @param inputs - Class values to merge (strings, arrays, or conditional objects).
 * @returns A single, de-duplicated class string.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
