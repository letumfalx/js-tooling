/**
 * Clamps the given number within the specified minimum and maximum bounds.
 *
 * @example
 *   clamp(5, 0, 10); // 5
 *   clamp(-5, 0, 10); // 0
 *   clamp(15, 0, 10); // 10
 *
 * @param value The number to clamp
 * @param minimum The lower bound of the range
 * @param maximum The upper bound of the range
 * @returns The minimum if the number below the range, the maximum if above the
 *   range, or the original number if it is within the range
 * @throws {RangeError} If minimum is greater than the maximum
 */
export function clamp(value: number, minimum: number, maximum: number): number {
  if (Number.isNaN(value) || Number.isNaN(minimum) || Number.isNaN(maximum)) {
    return NaN;
  }

  if (minimum > maximum) {
    throw new RangeError("min must be less than or equal to max");
  }

  if (value < minimum) return minimum;
  if (value > maximum) return maximum;

  if (value === 0 && minimum === 0) {
    return Object.is(minimum, -0) ? -0 : 0;
  }

  return value;
}
