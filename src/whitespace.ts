/**
 * Whitespace and trimming utilities
 */

import { ensureString, isNonNegativeInteger, isPositiveInteger } from './internal/validation';

/**
 * Removes whitespace from both ends
 */
export function trim(str: string): string {
  return ensureString(str).trim();
}

/**
 * Removes whitespace from the start
 */
export function trimStart(str: string): string {
  return ensureString(str).trimStart();
}

/**
 * Removes whitespace from the end
 */
export function trimEnd(str: string): string {
  return ensureString(str).trimEnd();
}

/**
 * Removes specific characters from both ends
 */
export function trimChars(str: string, chars: string): string {
  const s = ensureString(str);
  const c = ensureString(chars);
  if (c.length === 0) {
    return s;
  }
  const escaped = c.replace(/[-\\^$*+?.()|[\]{}]/g, '\\$&');
  const pattern = new RegExp(`^[${escaped}]+|[${escaped}]+$`, 'g');
  return s.replace(pattern, '');
}

/**
 * Removes specific characters from the start
 */
export function trimCharsStart(str: string, chars: string): string {
  const s = ensureString(str);
  const c = ensureString(chars);
  if (c.length === 0) {
    return s;
  }
  const escaped = c.replace(/[-\\^$*+?.()|[\]{}]/g, '\\$&');
  const pattern = new RegExp(`^[${escaped}]+`, 'g');
  return s.replace(pattern, '');
}

/**
 * Removes specific characters from the end
 */
export function trimCharsEnd(str: string, chars: string): string {
  const s = ensureString(str);
  const c = ensureString(chars);
  if (c.length === 0) {
    return s;
  }
  const escaped = c.replace(/[-\\^$*+?.()|[\]{}]/g, '\\$&');
  const pattern = new RegExp(`[${escaped}]+$`, 'g');
  return s.replace(pattern, '');
}

/**
 * Collapses multiple whitespace characters into single spaces
 */
export function collapseWhitespace(str: string): string {
  return ensureString(str).replace(/\s+/g, ' ').trim();
}

/**
 * Removes all whitespace from the string
 */
export function removeWhitespace(str: string): string {
  return ensureString(str).replace(/\s+/g, '');
}

/**
 * Pads the start of string to given length
 */
export function padStart(str: string, length: number, char = ' '): string {
  const s = ensureString(str);
  if (!isNonNegativeInteger(length) || length <= s.length) {
    return s;
  }
  const padChar = char.length > 0 ? char.charAt(0) : ' ';
  return s.padStart(length, padChar);
}

/**
 * Pads the end of string to given length
 */
export function padEnd(str: string, length: number, char = ' '): string {
  const s = ensureString(str);
  if (!isNonNegativeInteger(length) || length <= s.length) {
    return s;
  }
  const padChar = char.length > 0 ? char.charAt(0) : ' ';
  return s.padEnd(length, padChar);
}

/**
 * Centers the string by padding both sides
 */
export function center(str: string, length: number, char = ' '): string {
  const s = ensureString(str);
  if (!isNonNegativeInteger(length) || length <= s.length) {
    return s;
  }
  const padChar = char.length > 0 ? char.charAt(0) : ' ';
  const totalPadding = length - s.length;
  const leftPadding = Math.floor(totalPadding / 2);
  const rightPadding = totalPadding - leftPadding;
  return padChar.repeat(leftPadding) + s + padChar.repeat(rightPadding);
}

/**
 * Repeats the string n times
 */
export function repeat(str: string, count: number): string {
  const s = ensureString(str);
  if (!isNonNegativeInteger(count)) {
    return '';
  }
  return s.repeat(count);
}

/**
 * Inserts a string at the specified position
 */
export function insert(str: string, index: number, value: string): string {
  const s = ensureString(str);
  const v = ensureString(value);
  const i = Math.max(0, Math.min(index, s.length));
  return s.slice(0, i) + v + s.slice(i);
}

/**
 * Removes characters from specified index
 */
export function removeAt(str: string, index: number, count = 1): string {
  const s = ensureString(str);
  if (index < 0 || index >= s.length || !isPositiveInteger(count)) {
    return s;
  }
  return s.slice(0, index) + s.slice(index + count);
}

/**
 * Adds indentation to each line
 */
export function indent(str: string, spaces = 2): string {
  const s = ensureString(str);
  const indentation = ' '.repeat(Math.max(0, spaces));
  return s
    .split('\n')
    .map((line: string) => indentation + line)
    .join('\n');
}

/**
 * Removes indentation from each line
 */
export function dedent(str: string): string {
  const s = ensureString(str);
  const lines = s.split('\n');
  const nonEmptyLines = lines.filter((line: string) => line.trim().length > 0);
  
  if (nonEmptyLines.length === 0) {
    return s;
  }

  const minIndent = Math.min(
    ...nonEmptyLines.map((line: string) => {
      const match = /^(\s*)/.exec(line);
      return match !== null && match[1] !== undefined ? match[1].length : 0;
    })
  );

  return lines.map((line: string) => line.slice(minIndent)).join('\n');
}
