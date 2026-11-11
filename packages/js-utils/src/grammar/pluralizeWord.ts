/**
 * Returns the singular or plural form of a word based on the provided count.
 *
 * If a custom plural form is provided, it will be used when the count is not 1.
 * Otherwise, the function applies common English pluralization rules.
 *
 * @example
 *   pluralizeWord("apple", 1); // "apple"
 *   pluralizeWord("apple", 2); // "apples"
 *   pluralizeWord("city", 2); // "cities"
 *   pluralizeWord("person", 2, "people"); // "people"
 *   pluralizeWord("sheep", 2, "sheep"); // "sheep"
 *
 * @param word The singular form of the word
 * @param count The quantity used to determine whther the singular or plural
 *   form should be returned
 * @param pluralForm Optional custom plural form to use when count is not 1
 */
export function pluralizeWord(
  word: string,
  count: number = 2,
  pluralForm: undefined | null | string = null
): string {
  if (count === 1) return word;

  if (pluralForm !== null) return pluralForm;

  // Words ending in s, x, z, ch, or sh
  if (/(s|x|z|ch|sh)$/i.test(word)) {
    return `${word}es`;
  }

  // Words ending in consonant + y
  if (/[^aeiou]y$/i.test(word)) {
    return `${word.slice(0, -1)}ies`;
  }

  // Words ending in f or fe
  if (/fe$/i.test(word)) {
    return `${word.slice(0, -2)}ves`;
  }

  if (/f$/i.test(word)) {
    return `${word.slice(0, -1)}ves`;
  }

  // Words ending in consonant + o
  if (/[^aeiou]o$/i.test(word)) {
    return `${word}es`;
  }

  return `${word}s`;
}
