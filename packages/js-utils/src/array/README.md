# @letumfalx/js-utils/array

A collection of utilities for working with arrays and array-like values.

## 🚀 Usage

```ts
import { ensureArray, isNotEmpty } from "@letumfalx/js-utils/array";
```

## 🧰 Available Utilities

### `ensureArray`

Ensures that the given value is an array.

If the provided value is already an array, it returns the original array reference by default. You can optionally request a shallow copy.

**Signature:**

```ts
function ensureArray<TEntry>(
  arrayOrValue: OneOrMany<TEntry>,
  options?: EnsureArrayOptions
): TEntry[];
```

**Parameters:**

| Parameter      | Type                 | Default      | Description                             |
| :------------- | :------------------- | :----------- | :-------------------------------------- |
| `arrayOrValue` | `OneOrMany<TEntry>`  | **Required** | The value or array to check and ensure. |
| `options`      | `EnsureArrayOptions` | _Optional_   | Optional configurations.                |

**Options:**

| Option     | Type      | Default | Description                                                                        |
| :--------- | :-------- | :------ | :--------------------------------------------------------------------------------- |
| `newArray` | `boolean` | `false` | Determine whether to return a shallow copy of the array if it is already an array. |

**Examples:**

```ts
import { ensureArray } from "@letumfalx/js-utils/array";

// Wraps a single value in an array.
ensureArray(1); // [1]

// Returns the original array reference by default.
const values = [1, 2, 3];
ensureArray(values) === values; // true

// Returns a shallow copy when newArray is true.
const values = [1, 2, 3];
ensureArray(values, { newArray: true }) === values; // false
```

### `isNotEmpty`

Checks whether the given array contains at least one element.

This function also acts as a TypeScript type guard, narrowing the array type to `NonEmptyArray<TEntry>` when the array is not empty.

**Signature:**

```ts
function isNotEmpty<TEntry>(array: TEntry[]): array is NonEmptyArray<TEntry>;
```

**Parameters:**

| Parameter | Type       | Default      | Description         |
| :-------- | :--------- | :----------- | :------------------ |
| `array`   | `TEntry[]` | **Required** | The array to check. |

**Examples:**

```ts
import { isNotEmpty } from "@letumfalx/js-utils/array";

const values = [1, 2, 3];

if (isNotEmpty(values)) {
  // values is narrowed to NonEmptyArray<number>.
  console.log(values[0]);
}

isNotEmpty([]); // false
isNotEmpty([1]); // true
```
