/**
 * Creates a record with optional keys and a specified value type. By default,
 * values may also be undefined. Set ValueCanBeUndefined to false to disallow
 * explicitly assigning undefined to a present key.
 *
 * @example
 *   type A = PartialRecord<"foo" | "bar", string>;
 *   // { foo?: string | undefined; bar?: string | undefined }
 *   type B = PartialRecord<"foo" | "bar", string, false>;
 *   // { foo?: string; bar?: string }
 */
export type PartialRecord<
  TKey extends PropertyKey,
  TValue,
  ValueCanBeUndefined extends boolean = true,
> = Partial<
  Record<TKey, ValueCanBeUndefined extends true ? TValue | undefined : TValue>
>;
