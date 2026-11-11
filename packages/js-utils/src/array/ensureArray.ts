import type { OneOrMany } from "../types";

export type EnsureArrayOptions = {
  /**
   * Determine whether to return a shallow copy of the array if it is already an
   * array.
   *
   * @default false
   */
  newArray?: undefined | boolean;
};

/**
 * Ensures that the given value is an array.
 *
 * @example
 *   // Wraps a single value in an array.
 *   ensureArray(1); // [1]
 *
 * @example
 *   // Returns the original array reference by default.
 *   const values = [1, 2, 3];
 *   ensureArray(values) === values; // true
 *
 * @example
 *   // Returns a shallow copy when newArray is true.
 *   const values = [1, 2, 3];
 *   ensureArray(values, { newArray: true }) === values; // false
 *
 * @param arrayOrValue The value or array to check and ensure
 * @param options Optional configurations
 */
export function ensureArray<TEntry>(
  arrayOrValue: OneOrMany<TEntry>,
  options: EnsureArrayOptions = {}
): TEntry[] {
  const { newArray = false } = options;

  return Array.isArray(arrayOrValue)
    ? newArray
      ? arrayOrValue.slice()
      : arrayOrValue
    : [arrayOrValue];
}
