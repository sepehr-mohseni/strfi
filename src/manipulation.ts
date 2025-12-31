/**
 * String manipulation and transformation utilities
 */

import { ensureString, isNonNegativeInteger, clamp } from './internal/validation';
import type { TruncateOptions, WrapOptions, SlugOptions } from './types';

/**
 * Reverses a string (Unicode-aware)
 */
export function reverse(str: string): string {
  const s = ensureString(str);
  return [...s].reverse().join('');
}

/**
 * Truncates string to specified length
 */
export function truncate(str: string, options: TruncateOptions): string {
  const s = ensureString(str);
  const { length, omission = '...', separator } = options;

  if (!isNonNegativeInteger(length) || s.length <= length) {
    return s;
  }

  const end = length - omission.length;
  if (end < 1) {
    return omission.slice(0, length);
  }

  let truncated = s.slice(0, end);

  if (separator !== undefined) {
    if (typeof separator === 'string') {
      const lastIndex = truncated.lastIndexOf(separator);
      if (lastIndex > 0) {
        truncated = truncated.slice(0, lastIndex);
      }
    } else {
      // For regex separator, find all matches and truncate before the last one within bounds
      const globalRegex = new RegExp(separator.source, 'g' + (separator.flags.replace('g', '')));
      let lastSepEnd = -1;
      let match: RegExpExecArray | null;
      while ((match = globalRegex.exec(truncated)) !== null) {
        lastSepEnd = match.index;
      }
      if (lastSepEnd > 0) {
        truncated = s.slice(0, lastSepEnd);
      }
    }
  }

  return truncated + omission;
}

/**
 * Truncates string in the middle
 */
export function truncateMiddle(str: string, length: number, omission = '...'): string {
  const s = ensureString(str);

  if (!isNonNegativeInteger(length) || s.length <= length) {
    return s;
  }

  if (length <= omission.length) {
    return omission.slice(0, length);
  }

  const available = length - omission.length;
  const startLen = Math.ceil(available / 2);
  const endLen = Math.floor(available / 2);

  return s.slice(0, startLen) + omission + s.slice(s.length - endLen);
}

/**
 * Wraps text to specified width
 */
export function wordWrap(str: string, options: WrapOptions): string {
  const s = ensureString(str);
  const { width, indent = '', cut = false } = options;

  if (width <= 0) {
    return s;
  }

  const lines: string[] = [];
  const paragraphs = s.split('\n');

  for (const paragraph of paragraphs) {
    if (paragraph.length === 0) {
      lines.push('');
      continue;
    }

    const words = paragraph.split(/\s+/);
    let currentLine = '';

    for (const word of words) {
      if (word.length === 0) {
        continue;
      }

      if (cut && word.length > width) {
        if (currentLine.length > 0) {
          lines.push(indent + currentLine.trim());
          currentLine = '';
        }
        let remaining = word;
        while (remaining.length > width) {
          lines.push(indent + remaining.slice(0, width));
          remaining = remaining.slice(width);
        }
        currentLine = remaining;
      } else if (currentLine.length + word.length + 1 > width) {
        if (currentLine.length > 0) {
          lines.push(indent + currentLine.trim());
        }
        currentLine = word;
      } else {
        currentLine += (currentLine.length > 0 ? ' ' : '') + word;
      }
    }

    if (currentLine.length > 0) {
      lines.push(indent + currentLine.trim());
    }
  }

  return lines.join('\n');
}

/**
 * Generates a URL-safe slug
 */
export function slugify(str: string, options: SlugOptions = {}): string {
  const s = ensureString(str);
  const { separator = '-', lowercase = true, strict = false } = options;

  let result = s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s-]/g, strict ? '' : ' ')
    .trim()
    .replace(/[\s_-]+/g, separator);

  if (lowercase) {
    result = result.toLowerCase();
  }

  result = result.replace(new RegExp(`^${escapeRegex(separator)}+|${escapeRegex(separator)}+$`, 'g'), '');

  return result;
}

/**
 * Escapes special regex characters
 */
function escapeRegex(str: string): string {
  return str.replace(/[-\\^$*+?.()|[\]{}]/g, '\\$&');
}

/**
 * Extracts substring between two delimiters
 */
export function between(str: string, start: string, end: string): string {
  const s = ensureString(str);
  const startIndex = s.indexOf(start);
  
  if (startIndex === -1) {
    return '';
  }

  const searchStart = startIndex + start.length;
  const endIndex = s.indexOf(end, searchStart);
  
  if (endIndex === -1) {
    return '';
  }

  return s.slice(searchStart, endIndex);
}

/**
 * Extracts all substrings between delimiters
 */
export function betweenAll(str: string, start: string, end: string): string[] {
  const s = ensureString(str);
  const results: string[] = [];
  let searchStart = 0;

  while (searchStart < s.length) {
    const startIndex = s.indexOf(start, searchStart);
    if (startIndex === -1) {
      break;
    }

    const contentStart = startIndex + start.length;
    const endIndex = s.indexOf(end, contentStart);
    if (endIndex === -1) {
      break;
    }

    results.push(s.slice(contentStart, endIndex));
    searchStart = endIndex + end.length;
  }

  return results;
}

/**
 * Removes substring from string
 */
export function remove(str: string, search: string | RegExp): string {
  const s = ensureString(str);
  if (typeof search === 'string') {
    return s.split(search).join('');
  }
  return s.replace(new RegExp(search.source, search.flags.includes('g') ? search.flags : search.flags + 'g'), '');
}

/**
 * Replaces first occurrence
 */
export function replaceFirst(str: string, search: string, replacement: string): string {
  const s = ensureString(str);
  const index = s.indexOf(search);
  if (index === -1) {
    return s;
  }
  return s.slice(0, index) + replacement + s.slice(index + search.length);
}

/**
 * Replaces last occurrence
 */
export function replaceLast(str: string, search: string, replacement: string): string {
  const s = ensureString(str);
  const index = s.lastIndexOf(search);
  if (index === -1) {
    return s;
  }
  return s.slice(0, index) + replacement + s.slice(index + search.length);
}

/**
 * Replaces all occurrences
 */
export function replaceAll(str: string, search: string, replacement: string): string {
  const s = ensureString(str);
  return s.split(search).join(replacement);
}

/**
 * Masks part of string with specified character
 */
export function mask(str: string, start: number, length?: number, char = '*'): string {
  const s = ensureString(str);
  const maskChar = char.charAt(0) || '*';
  
  if (start < 0) {
    const actualStart = Math.max(0, s.length + start);
    const actualLength = length ?? s.length - actualStart;
    return (
      s.slice(0, actualStart) +
      maskChar.repeat(Math.min(actualLength, s.length - actualStart)) +
      s.slice(actualStart + Math.min(actualLength, s.length - actualStart))
    );
  }

  const clampedStart = clamp(start, 0, s.length);
  const maskLength = length ?? s.length - clampedStart;
  const clampedLength = Math.min(maskLength, s.length - clampedStart);

  return s.slice(0, clampedStart) + maskChar.repeat(clampedLength) + s.slice(clampedStart + clampedLength);
}

/**
 * Shuffles characters in string randomly
 */
export function shuffle(str: string): string {
  const s = ensureString(str);
  const arr = [...s];
  
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j] as string, arr[i] as string];
  }
  
  return arr.join('');
}

/**
 * Splits string into chunks of specified size
 */
export function chunk(str: string, size: number): string[] {
  const s = ensureString(str);
  
  if (size <= 0 || !Number.isInteger(size)) {
    return s.length > 0 ? [s] : [];
  }

  const chunks: string[] = [];
  for (let i = 0; i < s.length; i += size) {
    chunks.push(s.slice(i, i + size));
  }
  
  return chunks;
}

/**
 * Splits string by multiple delimiters
 */
export function splitBy(str: string, delimiters: string[]): string[] {
  const s = ensureString(str);
  
  if (delimiters.length === 0) {
    return [s];
  }

  const escaped = delimiters.map((d: string) => d.replace(/[-\\^$*+?.()|[\]{}]/g, '\\$&'));
  const pattern = new RegExp(escaped.join('|'), 'g');
  
  return s.split(pattern).filter((part: string) => part.length > 0);
}

/**
 * Joins array elements with last separator
 */
export function join(arr: string[], separator: string, lastSeparator?: string): string {
  if (arr.length === 0) {
    return '';
  }
  if (arr.length === 1) {
    return arr[0] ?? '';
  }
  if (lastSeparator === undefined) {
    return arr.join(separator);
  }
  
  const last = arr[arr.length - 1];
  const rest = arr.slice(0, -1);
  return rest.join(separator) + lastSeparator + last;
}

/**
 * Strips HTML tags from string
 */
export function stripTags(str: string) {
  return ensureString(str).replace(/<[^>]*>/g, '');
}

/**
 * Normalizes line endings to specified format
 */
export function normalizeLineEndings(str: string, ending: '\n' | '\r\n' | '\r' = '\n') {
  return ensureString(str).replace(/\r\n|\r|\n/g, ending);
}

/**
 * Wraps string with prefix and suffix
 */
export function surround(str: string, wrapper: string) {
  return wrapper + ensureString(str) + wrapper;
}

/**
 * Ensures string starts with prefix
 */
export function ensurePrefix(str: string, prefix: string) {
  const s = ensureString(str);
  return s.startsWith(prefix) ? s : prefix + s;
}

/**
 * Ensures string ends with suffix
 */
export function ensureSuffix(str: string, suffix: string) {
  const s = ensureString(str);
  return s.endsWith(suffix) ? s : s + suffix;
}

/**
 * Removes prefix if present
 */
export function removePrefix(str: string, prefix: string) {
  const s = ensureString(str);
  return s.startsWith(prefix) ? s.slice(prefix.length) : s;
}

/**
 * Removes suffix if present
 */
export function removeSuffix(str: string, suffix: string) {
  const s = ensureString(str);
  return s.endsWith(suffix) ? s.slice(0, -suffix.length) : s;
}

/**
 * Splits string into lines
 */
export function lines(str: string) {
  return ensureString(str).split(/\r\n|\r|\n/);
}

/**
 * Gets the first n characters
 */
export function first(str: string, n = 1) {
  return ensureString(str).slice(0, Math.max(0, n));
}

/**
 * Gets the last n characters
 */
export function last(str: string, n = 1) {
  const s = ensureString(str);
  return n <= 0 ? '' : s.slice(-n);
}
