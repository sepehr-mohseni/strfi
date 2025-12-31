/**
 * Unicode and internationalization utilities
 */

import { ensureString, normalizeLocale } from './internal/validation';

/**
 * Normalizes Unicode string
 */
export function normalize(str: string, form: 'NFC' | 'NFD' | 'NFKC' | 'NFKD' = 'NFC'): string {
  return ensureString(str).normalize(form);
}

/**
 * Removes diacritics/accents from string
 */
export function removeDiacritics(str: string): string {
  return ensureString(str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/**
 * Gets Unicode code points
 */
export function toCodePoints(str: string): number[] {
  const s = ensureString(str);
  const codePoints: number[] = [];
  
  for (const char of s) {
    const cp = char.codePointAt(0);
    if (cp !== undefined) {
      codePoints.push(cp);
    }
  }
  
  return codePoints;
}

/**
 * Creates string from Unicode code points
 */
export function fromCodePoints(codePoints: number[]): string {
  return String.fromCodePoint(...codePoints);
}

// Type definition for Intl.Segmenter (ES2022+)
interface SegmenterConstructor {
  new (locale?: string, options?: { granularity: string }): {
    segment: (s: string) => Iterable<{ segment: string; isWordLike?: boolean }>;
  };
}

/**
 * Gets grapheme count (visible characters)
 */
export function graphemeLength(str: string): number {
  const s = ensureString(str);
  // Use Intl.Segmenter if available, otherwise fall back to spread
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const SegmenterClass = (Intl as unknown as { Segmenter: SegmenterConstructor }).Segmenter;
    const segmenter = new SegmenterClass(undefined, { granularity: 'grapheme' });
    return [...segmenter.segment(s)].length;
  }
  return [...s].length;
}

/**
 * Splits string into grapheme clusters
 */
export function toGraphemes(str: string): string[] {
  const s = ensureString(str);
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const SegmenterClass = (Intl as unknown as { Segmenter: SegmenterConstructor }).Segmenter;
    const segmenter = new SegmenterClass(undefined, { granularity: 'grapheme' });
    return [...segmenter.segment(s)].map((seg) => seg.segment);
  }
  return [...s];
}

/**
 * Gets words using locale-aware word boundaries
 */
export function toWords(str: string, locale?: string): string[] {
  const s = ensureString(str);
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const SegmenterClass = (Intl as unknown as { Segmenter: SegmenterConstructor }).Segmenter;
    const segmenter = new SegmenterClass(locale, { granularity: 'word' });
    return [...segmenter.segment(s)]
      .filter((seg) => seg.isWordLike)
      .map((seg) => seg.segment);
  }
  return s.split(/\s+/).filter((word: string) => word.length > 0);
}

/**
 * Checks if character is a Unicode letter
 */
export function isLetter(char: string, _locale?: string) {
  const c = ensureString(char);
  if (c.length === 0) {
    return false;
  }
  const firstChar = [...c][0] ?? '';
  return /\p{L}/u.test(firstChar);
}

/**
 * Checks if character is a digit
 */
export function isDigit(char: string): boolean {
  const c = ensureString(char);
  if (c.length === 0) {
    return false;
  }
  const firstChar = [...c][0] ?? '';
  return /\p{N}/u.test(firstChar);
}

/**
 * Checks if character is a space
 */
export function isSpace(char: string): boolean {
  const c = ensureString(char);
  if (c.length === 0) {
    return false;
  }
  const firstChar = [...c][0] ?? '';
  return /\p{Z}/u.test(firstChar);
}

/**
 * Checks if character is punctuation
 */
export function isPunctuation(char: string): boolean {
  const c = ensureString(char);
  if (c.length === 0) {
    return false;
  }
  const firstChar = [...c][0] ?? '';
  return /\p{P}/u.test(firstChar);
}

/**
 * Checks if string is RTL (right-to-left)
 */
export function isRTL(str: string): boolean {
  const s = ensureString(str);
  // Check for RTL characters (Arabic, Hebrew, etc.)
  return /[\u0591-\u07FF\uFB1D-\uFDFD\uFE70-\uFEFC]/.test(s);
}

/**
 * Checks if string is LTR (left-to-right)
 */
export function isLTR(str: string): boolean {
  const s = ensureString(str);
  if (s.length === 0) {
    return false;
  }
  return !isRTL(s);
}

/**
 * Gets text direction
 */
export function getDirection(str: string): 'ltr' | 'rtl' | 'neutral' {
  const s = ensureString(str).trim();
  if (s.length === 0) {
    return 'neutral';
  }
  return isRTL(s) ? 'rtl' : 'ltr';
}

/**
 * Formats number according to locale
 */
export function formatNumber(value: number, locale?: string, options?: Intl.NumberFormatOptions): string {
  const locales = normalizeLocale(locale);
  return new Intl.NumberFormat(locales, options).format(value);
}

/**
 * Formats date according to locale
 */
export function formatDate(date: Date, locale?: string, options?: Intl.DateTimeFormatOptions): string {
  const locales = normalizeLocale(locale);
  return new Intl.DateTimeFormat(locales, options).format(date);
}

/**
 * Formats currency according to locale
 */
export function formatCurrency(value: number, currency: string, locale?: string): string {
  const locales = normalizeLocale(locale);
  return new Intl.NumberFormat(locales, {
    style: 'currency',
    currency
  }).format(value);
}

/**
 * Formats relative time
 */
export function formatRelativeTime(value: number, unit: Intl.RelativeTimeFormatUnit, locale?: string): string {
  const locales = normalizeLocale(locale);
  return new Intl.RelativeTimeFormat(locales).format(value, unit);
}

/**
 * Pluralizes based on count and locale
 */
export function pluralize(count: number, forms: { one: string; other: string; zero?: string; two?: string; few?: string; many?: string }, locale?: string): string {
  const locales = normalizeLocale(locale);
  const pluralRules = new Intl.PluralRules(locales);
  const rule = pluralRules.select(count);
  
  switch (rule) {
    case 'zero':
      return forms.zero ?? forms.other;
    case 'one':
      return forms.one;
    case 'two':
      return forms.two ?? forms.other;
    case 'few':
      return forms.few ?? forms.other;
    case 'many':
      return forms.many ?? forms.other;
    default:
      return forms.other;
  }
}

/**
 * Sorts strings using locale-aware collation
 */
export function collate(strings: string[], locale?: string, options?: Intl.CollatorOptions) {
  const locales = normalizeLocale(locale);
  const collator = new Intl.Collator(locales, options);
  return [...strings].sort((a, b) => collator.compare(a, b));
}

/**
 * Gets display name for locale
 */
export function getLocaleDisplayName(localeCode: string, displayLocale?: string): string {
  const locales = normalizeLocale(displayLocale);
  try {
    return new Intl.DisplayNames(locales, { type: 'language' }).of(localeCode) ?? localeCode;
  } catch {
    return localeCode;
  }
}

/**
 * Gets display name for region
 */
export function getRegionDisplayName(regionCode: string, displayLocale?: string): string {
  const locales = normalizeLocale(displayLocale);
  try {
    return new Intl.DisplayNames(locales, { type: 'region' }).of(regionCode) ?? regionCode;
  } catch {
    return regionCode;
  }
}
