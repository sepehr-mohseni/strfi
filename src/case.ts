/**
 * Case transformation utilities
 * Handles Unicode-aware case conversions and various naming conventions
 */

import { ensureString, normalizeLocale } from './internal/validation';
import type { LocaleOptions } from './types';

/**
 * Converts string to uppercase
 */
export function toUpperCase(str: string, options?: LocaleOptions): string {
  const s = ensureString(str);
  const locales = normalizeLocale(options?.locale);
  return locales ? s.toLocaleUpperCase(locales) : s.toUpperCase();
}

/**
 * Converts string to lowercase
 */
export function toLowerCase(str: string, options?: LocaleOptions): string {
  const s = ensureString(str);
  const locales = normalizeLocale(options?.locale);
  return locales ? s.toLocaleLowerCase(locales) : s.toLowerCase();
}

/**
 * Capitalizes the first character of a string
 */
export function capitalize(str: string, options?: LocaleOptions): string {
  const s = ensureString(str);
  if (s.length === 0) {
    return s;
  }
  const first = toUpperCase(s.charAt(0), options);
  return first + s.slice(1);
}

/**
 * Uncapitalizes the first character of a string
 */
export function uncapitalize(str: string, options?: LocaleOptions): string {
  const s = ensureString(str);
  if (s.length === 0) {
    return s;
  }
  const first = toLowerCase(s.charAt(0), options);
  return first + s.slice(1);
}

/**
 * Capitalizes the first character of each word
 */
export function titleCase(str: string, options?: LocaleOptions): string {
  const s = ensureString(str);
  return s.replace(/\b\w/g, (char: string) => toUpperCase(char, options));
}

/**
 * Converts to camelCase: "hello-world" → "helloWorld"
 */
export function camelCase(str: string) {
  const s = ensureString(str);
  return s
    .replace(/[-_\s]+(.)?/g, (_, c) => (c !== undefined && c !== '' ? c.toUpperCase() : ''))
    .replace(/^[A-Z]/, c => c.toLowerCase());
}

/**
 * Converts string to PascalCase
 */
export function pascalCase(str: string): string {
  const camel = camelCase(str);
  if (camel.length === 0) {
    return camel;
  }
  return camel.charAt(0).toUpperCase() + camel.slice(1);
}

/**
 * Converts string to snake_case
 */
export function snakeCase(str: string): string {
  const s = ensureString(str);
  return s
    .replace(/([a-z])([A-Z])/g, '$1_$2')
    .replace(/[-\s]+/g, '_')
    .toLowerCase();
}

/**
 * Converts string to kebab-case
 */
export function kebabCase(str: string): string {
  const s = ensureString(str);
  return s
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/[_\s]+/g, '-')
    .toLowerCase();
}

/**
 * Converts string to CONSTANT_CASE
 */
export function constantCase(str: string): string {
  return snakeCase(str).toUpperCase();
}

/**
 * Converts string to dot.case
 */
export function dotCase(str: string): string {
  const s = ensureString(str);
  return s
    .replace(/([a-z])([A-Z])/g, '$1.$2')
    .replace(/[-_\s]+/g, '.')
    .toLowerCase();
}

/**
 * Converts string to path/case
 */
export function pathCase(str: string): string {
  const s = ensureString(str);
  return s
    .replace(/([a-z])([A-Z])/g, '$1/$2')
    .replace(/[-_\s]+/g, '/')
    .toLowerCase();
}

/**
 * Converts string to Sentence case
 */
export function sentenceCase(str: string, options?: LocaleOptions): string {
  const s = ensureString(str);
  const lower = toLowerCase(
    s.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[-_]+/g, ' '),
    options
  );
  return capitalize(lower, options);
}

/**
 * Swaps the case of each character
 */
export function swapCase(str: string): string {
  const s = ensureString(str);
  return s
    .split('')
    .map((char: string) => {
      if (char === char.toUpperCase()) {
        return char.toLowerCase();
      }
      return char.toUpperCase();
    })
    .join('');
}

/**
 * Checks if string is all uppercase
 */
export function isUpperCase(str: string): boolean {
  const s = ensureString(str);
  return s === s.toUpperCase() && s !== s.toLowerCase();
}

/**
 * Checks if string is all lowercase
 */
export function isLowerCase(str: string): boolean {
  const s = ensureString(str);
  return s === s.toLowerCase() && s !== s.toUpperCase();
}

/**
 * Checks if string is in title case
 */
export function isTitleCase(str: string): boolean {
  const s = ensureString(str);
  return s === titleCase(s) && /[a-zA-Z]/.test(s);
}
