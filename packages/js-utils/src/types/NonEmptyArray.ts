/**
 * Represents an array that contains at least one element.
 *
 * Useful for enforcing non-empty arrays at the type level and ensuring that the
 * first element is always accessible.
 *
 * @example
 *   // Valid non-empty arrays.
 *   const numbers: NonEmptyArray<number> = [1];
 *   const values: NonEmptyArray<string> = ["a", "b", "c"];
 *
 * @example
 *   // The first element is guaranteed to exist.
 *   const [first, ...rest]: NonEmptyArray<number> = [1, 2, 3];
 *
 * @example
 *   // Empty arrays are not assignable.
 *   const values: NonEmptyArray<number> = []; // TypeScript error
 */
export type NonEmptyArray<TEntry> = [TEntry, ...TEntry[]];
