/**
 * String search and analysis utilities
 */

import { ensureString } from './internal/validation';

/**
 * Counts occurrences of substring
 */
export function countOccurrences(str: string, search: string, overlapping = false): number {
  const s = ensureString(str);
  const searchStr = ensureString(search);
  
  if (searchStr.length === 0) {
    return 0;
  }

  let count = 0;
  let position = 0;

  while (position <= s.length - searchStr.length) {
    const index = s.indexOf(searchStr, position);
    if (index === -1) {
      break;
    }
    count++;
    position = overlapping ? index + 1 : index + searchStr.length;
  }

  return count;
}

/**
 * Counts words in string
 */
export function countWords(str: string): number {
  const s = ensureString(str).trim();
  if (s.length === 0) {
    return 0;
  }
  return s.split(/\s+/).length;
}

/**
 * Counts lines in string
 */
export function countLines(str: string): number {
  const s = ensureString(str);
  if (s.length === 0) {
    return 0;
  }
  return s.split(/\r\n|\r|\n/).length;
}

/**
 * Counts sentences in string
 */
export function countSentences(str: string): number {
  const s = ensureString(str).trim();
  if (s.length === 0) {
    return 0;
  }
  const sentences = s.split(/[.!?]+/).filter((sentence: string) => sentence.trim().length > 0);
  return sentences.length;
}

/**
 * Counts paragraphs in string
 */
export function countParagraphs(str: string): number {
  const s = ensureString(str).trim();
  if (s.length === 0) {
    return 0;
  }
  const paragraphs = s.split(/\n\s*\n/).filter((p: string) => p.trim().length > 0);
  return paragraphs.length;
}

/**
 * Gets character frequency map
 */
export function charFrequency(str: string): Map<string, number> {
  const s = ensureString(str);
  const freq = new Map<string, number>();
  
  for (const char of s) {
    freq.set(char, (freq.get(char) ?? 0) + 1);
  }
  
  return freq;
}

/**
 * Gets word frequency map
 */
export function wordFrequency(str: string): Map<string, number> {
  const s = ensureString(str).toLowerCase();
  const words = s.split(/\s+/).filter((word: string) => word.length > 0);
  const freq = new Map<string, number>();
  
  for (const word of words) {
    const cleaned = word.replace(/[^\w]/g, '');
    if (cleaned.length > 0) {
      freq.set(cleaned, (freq.get(cleaned) ?? 0) + 1);
    }
  }
  
  return freq;
}

/**
 * Finds all indices of substring
 */
export function indicesOf(str: string, search: string): number[] {
  const s = ensureString(str);
  const searchStr = ensureString(search);
  
  if (searchStr.length === 0) {
    return [];
  }

  const indices: number[] = [];
  let position = 0;

  while (position <= s.length - searchStr.length) {
    const index = s.indexOf(searchStr, position);
    if (index === -1) {
      break;
    }
    indices.push(index);
    position = index + 1;
  }

  return indices;
}

/**
 * Finds nth occurrence of substring
 */
export function nthIndexOf(str: string, search: string, n: number): number {
  const s = ensureString(str);
  const searchStr = ensureString(search);
  
  if (n <= 0 || searchStr.length === 0) {
    return -1;
  }

  let count = 0;
  let position = 0;

  while (position <= s.length - searchStr.length) {
    const index = s.indexOf(searchStr, position);
    if (index === -1) {
      break;
    }
    count++;
    if (count === n) {
      return index;
    }
    position = index + 1;
  }

  return -1;
}

/**
 * Extracts all numbers from string
 */
export function extractNumbers(str: string): number[] {
  const s = ensureString(str);
  const matches = s.match(/-?\d+(\.\d+)?/g);
  return matches ? matches.map(Number) : [];
}

/**
 * Extracts all words from string
 */
export function extractWords(str: string): string[] {
  const s = ensureString(str);
  return s.split(/\s+/).filter((word) => /\w/.test(word));
}

/**
 * Extracts all email addresses from string
 */
export function extractEmails(str: string): string[] {
  const s = ensureString(str);
  const matches = s.match(/[^\s@]+@[^\s@]+\.[^\s@]+/g);
  return matches ?? [];
}

/**
 * Extracts all URLs from string
 */
export function extractUrls(str: string): string[] {
  const s = ensureString(str);
  const urlPattern = /https?:\/\/[^\s<>"{}|\\^`[\]]+/gi;
  const matches = s.match(urlPattern);
  return matches ?? [];
}

/**
 * Extracts all hashtags from string
 */
export function extractHashtags(str: string): string[] {
  const s = ensureString(str);
  const matches = s.match(/#\w+/g);
  return matches ? matches.map((tag) => tag.slice(1)) : [];
}

/**
 * Extracts all mentions from string
 */
export function extractMentions(str: string): string[] {
  const s = ensureString(str);
  const matches = s.match(/@\w+/g);
  return matches ? matches.map((mention) => mention.slice(1)) : [];
}

/**
 * Calculates Levenshtein distance between two strings
 */
export function levenshteinDistance(str1: string, str2: string): number {
  const s1 = ensureString(str1);
  const s2 = ensureString(str2);

  if (s1.length === 0) {
    return s2.length;
  }
  if (s2.length === 0) {
    return s1.length;
  }

  const matrix: number[][] = [];

  for (let i = 0; i <= s1.length; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= s2.length; j++) {
    matrix[0]![j] = j;
  }

  for (let i = 1; i <= s1.length; i++) {
    for (let j = 1; j <= s2.length; j++) {
      const cost = s1.charAt(i - 1) === s2.charAt(j - 1) ? 0 : 1;
      matrix[i]![j] = Math.min(
        (matrix[i - 1]?.[j] ?? 0) + 1,
        (matrix[i]?.[j - 1] ?? 0) + 1,
        (matrix[i - 1]?.[j - 1] ?? 0) + cost
      );
    }
  }

  return matrix[s1.length]?.[s2.length] ?? 0;
}

/**
 * Calculates string similarity (0 to 1)
 */
export function similarity(str1: string, str2: string): number {
  const s1 = ensureString(str1);
  const s2 = ensureString(str2);

  if (s1 === s2) {
    return 1;
  }

  const maxLength = Math.max(s1.length, s2.length);
  if (maxLength === 0) {
    return 1;
  }

  const distance = levenshteinDistance(s1, s2);
  return 1 - distance / maxLength;
}

/**
 * Gets longest common substring
 */
export function longestCommonSubstring(str1: string, str2: string): string {
  const s1 = ensureString(str1);
  const s2 = ensureString(str2);

  if (s1.length === 0 || s2.length === 0) {
    return '';
  }

  const matrix: number[][] = Array.from({ length: s1.length + 1 }, () =>
    Array.from({ length: s2.length + 1 }, () => 0)
  );

  let maxLength = 0;
  let endIndex = 0;

  for (let i = 1; i <= s1.length; i++) {
    for (let j = 1; j <= s2.length; j++) {
      if (s1.charAt(i - 1) === s2.charAt(j - 1)) {
        matrix[i]![j] = (matrix[i - 1]?.[j - 1] ?? 0) + 1;
        if ((matrix[i]?.[j] ?? 0) > maxLength) {
          maxLength = matrix[i]?.[j] ?? 0;
          endIndex = i;
        }
      }
    }
  }

  return s1.slice(endIndex - maxLength, endIndex);
}

/**
 * Gets longest common prefix among strings
 */
export function longestCommonPrefix(strings: string[]): string {
  if (strings.length === 0) {
    return '';
  }

  const first = ensureString(strings[0]);
  
  for (let i = 0; i < first.length; i++) {
    const char = first.charAt(i);
    for (let j = 1; j < strings.length; j++) {
      const current = ensureString(strings[j]);
      if (i >= current.length || current.charAt(i) !== char) {
        return first.slice(0, i);
      }
    }
  }

  return first;
}

/**
 * Gets longest common suffix among strings
 */
export function longestCommonSuffix(strings: string[]): string {
  if (strings.length === 0) {
    return '';
  }

  const reversed = strings.map((s) => [...ensureString(s)].reverse().join(''));
  const prefix = longestCommonPrefix(reversed);
  return [...prefix].reverse().join('');
}
