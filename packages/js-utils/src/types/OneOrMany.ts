/**
 * Represents either a single value or an array of values.
 *
 * Useful for APIs and utility functions that accept one or multiple values
 * without requiring the caller to always provide an array.
 *
 * @example
 *   const single: OneOrMany<string> = "hello";
 *   const multiple: OneOrMany<string> = ["hello", "world"];
 */
export type OneOrMany<T> = T | T[];
