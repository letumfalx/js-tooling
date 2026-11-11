# @letumfalx/js-utils/types

A collection of reusable TypeScript utility types for simplifying common type definitions and improving type safety.

## 🚀 Usage

```ts
import type {
  NonEmptyArray,
  OneOrMany,
  PartialRecord,
  SetRequiredAndOptional,
} from "@letumfalx/js-utils/types";
```

## 🧰 Available Types

### `NonEmptyArray`

Represents an array that contains at least one element.

Useful for enforcing non-empty arrays at the type level and ensuring that the first element is always accessible.

**Signature:**

```ts
type NonEmptyArray<TEntry> = [TEntry, ...TEntry[]];
```

**Type Parameters:**

| Parameter | Description                                  |
| :-------- | :------------------------------------------- |
| `TEntry`  | The type of elements contained in the array. |

**Examples:**

```ts
import type { NonEmptyArray } from "@letumfalx/js-utils/types";

// Valid non-empty arrays.
const numbers: NonEmptyArray<number> = [1];
const values: NonEmptyArray<string> = ["a", "b", "c"];

// The first element is guaranteed to exist.
const [first, ...rest]: NonEmptyArray<number> = [1, 2, 3];

// Empty arrays are not assignable.
const empty: NonEmptyArray<number> = []; // TypeScript error
```

### `OneOrMany`

Represents either a single value or an array of values.

Useful for APIs and utility functions that accept one or multiple values without requiring the caller to always provide an array.

**Signature:**

```ts
type OneOrMany<T> = T | T[];
```

**Type Parameters:**

| Parameter | Description                       |
| :-------- | :-------------------------------- |
| `T`       | The type of the individual value. |

**Examples:**

```ts
import type { OneOrMany } from "@letumfalx/js-utils/types";

// A single value.
const single: OneOrMany<string> = "hello";

// Multiple values.
const multiple: OneOrMany<string> = ["hello", "world"];
```

## `PartialRecord`

Creates a record with optional keys and a specified value type.

By default, values may also be explicitly assigned undefined. Set `ValueCanBeUndefined` to false to disallow explicitly assigning undefined to a present key.

**Signature:**

```ts
type PartialRecord<
  TKey extends PropertyKey,
  TValue,
  ValueCanBeUndefined extends boolean = true,
> = Partial<
  Record<TKey, ValueCanBeUndefined extends true ? TValue | undefined : TValue>
>;
```

**Type Parameters:**

| Parameter             | Default | Description                                                               |
| :-------------------- | :------ | :------------------------------------------------------------------------ |
| `TKey`                | -       | The allowed property keys. Must extend `PropertyKey`.                     |
| `TValue`              | -       | The type of values associated with the keys.                              |
| `ValueCanBeUndefined` | `true`  | Determines whether present properties can explicitly contain `undefined`. |

**Examples:**

```ts
import type { PartialRecord } from "@letumfalx/js-utils/types";

// Values can be undefined by default.
type A = PartialRecord<"foo" | "bar", string>;
// { foo?: string | undefined; bar?: string | undefined }

// Values cannot explicitly be undefined.
type B = PartialRecord<"foo" | "bar", string, false>;
// { foo?: string; bar?: string }
```

## `SetRequiredAndOptional`

Creates a type with specified keys required and other specified keys optional.

By default, all remaining keys become optional.

```ts
type SetRequiredAndOptional<
  TData,
  TRequiredKeys extends keyof TData,
  TOptionalKeys extends Exclude<keyof TData, TRequiredKeys> = Exclude<
    keyof TData,
    TRequiredKeys
  >,
> = Required<Pick<TData, TRequiredKeys>> & Partial<Pick<TData, TOptionalKeys>>;
```

**Type Parameters:**

| Parameter       | Default                                 | Description                       |
| :-------------- | :-------------------------------------- | :-------------------------------- |
| `TData`         | -                                       | The original object type.         |
| `TRequiredKeys` | -                                       | The keys that must be required.   |
| `TOptionalKeys` | All remaining keys except required keys | The keys that should be optional. |

**Examples:**

```ts
import type { SetRequiredAndOptional } from "@letumfalx/js-utils/types";

type User = {
  id: string;
  name: string;
  email: string;
};

// Only id is required; name and email are optional.
type UserInput = SetRequiredAndOptional<User, "id">;

// id is required, name is optional, and email is omitted.
type UserInputWithEmail = SetRequiredAndOptional<User, "id", "name">;
```
