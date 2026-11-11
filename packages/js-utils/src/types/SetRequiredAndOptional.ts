/**
 * Creates a type with the specified keys required and all remaining keys
 * optional by default.
 *
 * @example
 *   type User = {
 *     id: string;
 *     name: string;
 *     email: string;
 *   };
 *   // Only id is required; name and email are optional.
 *   type UserInput = PickRequiredOptional<User, "id">;
 *   // id is required, while only name is optional.
 *   type UserInputWithEmail = PickRequiredOptional<User, "id", "name">;
 */
export type SetRequiredAndOptional<
  TData,
  TRequiredKeys extends keyof TData,
  TOptionalKeys extends Exclude<keyof TData, TRequiredKeys> = Exclude<
    keyof TData,
    TRequiredKeys
  >,
> = Required<Pick<TData, TRequiredKeys>> & Partial<Pick<TData, TOptionalKeys>>;
