# @letumfalx/js-utils

A lightweight collection of framework-agnostic JS/TS utilities for common application tasks.

Designed to be simple, reusable, and easy to integrate into any JS/TS project.

## 📦 Installation

Install the package using your preferred package manager:

```bash
# npm
npm install @letumfalx/js-utils

# bun
bun add @letumfalx/js-utils

# pnpm
pnpm add @letumfalx/js-utils
```

## 🚀 Usage

Just import the utility function you want to use from the submodules:

```ts
import { ensureArray, isNotEmpty } from "@letumfalx/js-utils/array";
import { clamp } from "@letumfalx/js-utils/number";
import { pluralizeWord } from "@letumfalx/js-utils/grammar";

import type {
  NonEmptyArray,
  OneOrMany,
  PartialRecord,
  SetRequiredAndOptional,
} from "@letumfalx/js-utils/types";

const array = ensureArray(1);
const isNonEmptyArray = isNotEmpty([]);
const numberValue = clamp(1, 2, 3);
const pluralWord = pluralizeWord("plural", numberValue);

type Data = OneOrMany<string>;
type ManyData = NonEmptyArray<string>;
type Errors = PartialRecord<"name" | "email", string>;
type PartialUser = SetRequiredAndOptional<
  {
    id: number;
    name: string;
    email: string;
  },
  "id",
  "email"
>;
```

## 🧰 Available Modules

| Module                   | Description                                                                                          |
| :----------------------- | :--------------------------------------------------------------------------------------------------- |
| [array](./src/array)     | Utilities for working with arrays and array-like values.                                             |
| [grammar](./src/grammar) | Utilities for handling common grammatical transformations in text.                                   |
| [number](./src/number)   | Utilities for working with numbers and performing common numeric operations.                         |
| [types](./src/types)     | Reusable TypeScript utility types for simplifying common type definitions and improving type safety. |
