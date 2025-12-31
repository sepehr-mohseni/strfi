/**
 * Internal validation utilities
 * These functions ensure type safety and prevent common security issues
 */

/**
 * Ensures input is a valid string, returns empty string for null/undefined
 */
export function ensureString(value: unknown): string {
  if (value === null || value === undefined) {
    return '';
  }
  if (typeof value === 'string') {
    return value;
  }
  return String(value);
}

/**
 * Validates that a value is a non-negative integer
 */
export function isNonNegativeInteger(value: number): boolean {
  return Number.isInteger(value) && value >= 0;
}

/**
 * Validates that a value is a positive integer
 */
export function isPositiveInteger(value: number): boolean {
  return Number.isInteger(value) && value > 0;
}

/**
 * Clamps a number between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Safely gets a character from a string without throwing on invalid index
 */
export function safeCharAt(str: string, index: number): string {
  if (index < 0 || index >= str.length) {
    return '';
  }
  return str.charAt(index);
}

/**
 * Validates locale string format
 */
export function isValidLocale(locale: string): boolean {
  try {
    Intl.getCanonicalLocales(locale);
    return true;
  } catch {
    return false;
  }
}

/**
 * Normalizes locale input to array format
 */
export function normalizeLocale(locale?: string | string[]): string[] | undefined {
  if (locale === undefined) {
    return undefined;
  }
  if (Array.isArray(locale)) {
    return locale.filter(l => isValidLocale(l));
  }
  return isValidLocale(locale) ? [locale] : undefined;
}
