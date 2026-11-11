# @letumfalx/js-utils/number

A collection of utilities for working with numbers and performing common numeric operations.

## 🚀 Usage

```ts
import { clamp } from "@letumfalx/js-utils/number";
```

## 🧰 Available Utilities

### `clamp`

Clamps the given number within the specified minimum and maximum bounds.

Returns the minimum if the value is below the range, the maximum if it is above the range, or the original value if it is within the range.

Throws a RangeError if the minimum bound is greater than the maximum bound. Returns NaN if any of the arguments is NaN.

**Signature:**

```ts
function clamp(value: number, minimum: number, maximum: number): number;
```

**Parameters:**

| Parameter | Type     | Default      | Description                   |
| :-------- | :------- | :----------- | :---------------------------- |
| `value`   | `number` | **Required** | The number to clamp.          |
| `minimum` | `number` | **Required** | The lower bound of the range. |
| `maximum` | `number` | **Required** | The upper bound of the range. |

**Examples:**

```ts
import { clamp } from "@letumfalx/js-utils/number";

// Returns the original value when within the range.
clamp(5, 0, 10); // 5

// Returns the minimum when below the range.
clamp(-5, 0, 10); // 0

// Returns the maximum when above the range.
clamp(15, 0, 10); // 10

// Returns NaN if any argument is NaN.
clamp(NaN, 0, 10); // NaN

// Throws a RangeError if minimum exceeds maximum.
clamp(5, 10, 0); // RangeError
```
