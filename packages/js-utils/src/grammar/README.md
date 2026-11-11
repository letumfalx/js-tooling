# @letumfalx/js-utils/array

A collection of utilities for handling common grammatical transformations in text.

## 🚀 Usage

```ts
import { pluralizeWord } from "@letumfalx/js-utils/grammar";
```

## 🧰 Available Utilities

### `pluralizeWord`

Returns the singular or plural form of a word based on the provided count.

By default, the function applies common English pluralization rules. You can also provide a custom plural form for words with irregular pluralizations or unchanged singular and plural forms.

**Signature:**

```ts
function pluralizeWord(
  word: string,
  count?: number,
  pluralForm?: string | null
): string;
```

**Parameters:**

| Parameter    | Type           | Default      | Description                                                                            |
| :----------- | :------------- | :----------- | :------------------------------------------------------------------------------------- |
| `word`       | `string`       | **Required** | The singular form of the word.                                                         |
| `count`      | `number`       | `2`          | The quantity used to determine whether the singular or plural form should be returned. |
| `pluralForm` | `null\|string` | `null`       | An optional custom plural form to use when count is not 1.                             |

**Examples:**

```ts
import { pluralizeWord } from "@letumfalx/js-utils/grammar";

pluralizeWord("apple", 1); // "apple"
pluralizeWord("apple", 2); // "apples"
pluralizeWord("city", 2); // "cities"
pluralizeWord("person", 2, "people"); // "people"
pluralizeWord("sheep", 2, "sheep"); // "sheep"
```
