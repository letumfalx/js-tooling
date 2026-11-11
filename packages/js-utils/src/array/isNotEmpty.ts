import type { NonEmptyArray } from "../types";

/**
 * Checks whether the given array contains at least one element.
 *
 * Acts as a type guard that narrows the array type to {@link NonEmptyArray} when
 * the array is not empty.
 *
 * @example
 *   const values = [1, 2, 3];
 *
 *   if (isNotEmpty(values)) {
 *     // values is narrowed to NonEmptyArray<number>.
 *     console.log(values[0]);
 *   }
 *
 * @example
 *   isNotEmpty([]); // false
 *   isNotEmpty([1]); // true
 *
 * @param array The array to check
 */
export function isNotEmpty<TEntry>(
  array: TEntry[]
): array is NonEmptyArray<TEntry> {
  return array.length > 0;
}
