/**
 * String validation and checking utilities
 */

import { ensureString, normalizeLocale } from './internal/validation';
import type { LocaleOptions } from './types';

/**
 * Checks if string is empty or contains only whitespace
 */
export function isBlank(str: string): boolean {
  return ensureString(str).trim().length === 0;
}

/**
 * Checks if string has non-whitespace content
 */
export function isNotBlank(str: string): boolean {
  return !isBlank(str);
}

/**
 * Checks if string is empty
 */
export function isEmpty(str: string): boolean {
  return ensureString(str).length === 0;
}

/**
 * Checks if string is not empty
 */
export function isNotEmpty(str: string): boolean {
  return !isEmpty(str);
}

/**
 * Checks if string contains only alphabetic characters
 */
export function isAlpha(str: string): boolean {
  const s = ensureString(str);
  return s.length > 0 && /^[a-zA-Z]+$/.test(s);
}

/**
 * Checks if string contains only alphanumeric characters
 */
export function isAlphanumeric(str: string): boolean {
  const s = ensureString(str);
  return s.length > 0 && /^[a-zA-Z0-9]+$/.test(s);
}

/**
 * Checks if string contains only numeric characters
 */
export function isNumeric(str: string): boolean {
  const s = ensureString(str);
  return s.length > 0 && /^[0-9]+$/.test(s);
}

/**
 * Checks if string represents a valid integer
 */
export function isInteger(str: string): boolean {
  const s = ensureString(str);
  return s.length > 0 && /^-?\d+$/.test(s);
}

/**
 * Checks if string represents a valid decimal number
 */
export function isDecimal(str: string): boolean {
  const s = ensureString(str);
  return s.length > 0 && /^-?\d+(\.\d+)?$/.test(s);
}

/**
 * Checks if string contains only ASCII characters
 */
export function isAscii(str: string): boolean {
  const s = ensureString(str);
  // eslint-disable-next-line no-control-regex
  return /^[\x00-\x7F]*$/.test(s);
}

/**
 * Checks if string contains only printable ASCII characters
 */
export function isPrintableAscii(str: string): boolean {
  const s = ensureString(str);
  return /^[\x20-\x7E]*$/.test(s);
}

/**
 * Checks if string is a valid hexadecimal
 */
export function isHexadecimal(str: string): boolean {
  const s = ensureString(str);
  return s.length > 0 && /^[0-9a-fA-F]+$/.test(s);
}

/**
 * Checks if string is a valid UUID
 */
export function isUUID(str: string): boolean {
  const s = ensureString(str);
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(s);
}

/**
 * Checks if string is a valid email address
 */
export function isEmail(str: string): boolean {
  const s = ensureString(str);
  // RFC 5322 simplified pattern
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) && s.length <= 254;
}

/**
 * Checks if string is a valid URL
 */
export function isURL(str: string): boolean {
  const s = ensureString(str);
  try {
    new URL(s);
    return true;
  } catch {
    return false;
  }
}

/**
 * Checks if string is a valid JSON
 */
export function isJSON(str: string): boolean {
  const s = ensureString(str);
  if (s.length === 0) {
    return false;
  }
  try {
    JSON.parse(s);
    return true;
  } catch {
    return false;
  }
}

/**
 * Checks if string is a valid IPv4 address
 */
export function isIPv4(str: string): boolean {
  const s = ensureString(str);
  const parts = s.split('.');
  
  if (parts.length !== 4) {
    return false;
  }
  
  return parts.every((part: string) => {
    if (!/^\d+$/.test(part)) {
      return false;
    }
    const num = parseInt(part, 10);
    return num >= 0 && num <= 255 && String(num) === part;
  });
}

/**
 * Checks if string is a valid IPv6 address
 */
export function isIPv6(str: string): boolean {
  const s = ensureString(str);
  const pattern = /^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$|^::$|^::([0-9a-fA-F]{1,4}:){0,6}[0-9a-fA-F]{1,4}$|^([0-9a-fA-F]{1,4}:){1,7}:$|^([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}$|^([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}$|^([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}$|^([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}$|^([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}$|^[0-9a-fA-F]{1,4}:(:[0-9a-fA-F]{1,4}){1,6}$/;
  return pattern.test(s);
}

/**
 * Checks if string is a valid credit card number (Luhn check)
 */
export function isCreditCard(str: string): boolean {
  const s = ensureString(str).replace(/[\s-]/g, '');
  
  if (!/^\d{13,19}$/.test(s)) {
    return false;
  }

  let sum = 0;
  let isEven = false;
  
  for (let i = s.length - 1; i >= 0; i--) {
    let digit = parseInt(s.charAt(i), 10);
    
    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }
    
    sum += digit;
    isEven = !isEven;
  }
  
  return sum % 10 === 0;
}

/**
 * Checks if string is a valid slug
 */
export function isSlug(str: string): boolean {
  const s = ensureString(str);
  return s.length > 0 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
}

/**
 * Checks if string starts with specified substring
 */
export function startsWith(str: string, search: string, position = 0): boolean {
  const s = ensureString(str);
  return s.startsWith(search, position);
}

/**
 * Checks if string ends with specified substring
 */
export function endsWith(str: string, search: string, position?: number): boolean {
  const s = ensureString(str);
  return s.endsWith(search, position);
}

/**
 * Checks if string contains specified substring
 */
export function contains(str: string, search: string, position = 0): boolean {
  const s = ensureString(str);
  return s.indexOf(search, position) !== -1;
}

/**
 * Checks if string contains all specified substrings
 */
export function containsAll(str: string, searches: string[]): boolean {
  const s = ensureString(str);
  return searches.every((search) => s.includes(search));
}

/**
 * Checks if string contains any of specified substrings
 */
export function containsAny(str: string, searches: string[]): boolean {
  const s = ensureString(str);
  return searches.some((search) => s.includes(search));
}

/**
 * Checks if string matches pattern
 */
export function matches(str: string, pattern: RegExp): boolean {
  const s = ensureString(str);
  return pattern.test(s);
}

/**
 * Compares two strings with locale support
 */
export function compare(str1: string, str2: string, options?: LocaleOptions): number {
  const s1 = ensureString(str1);
  const s2 = ensureString(str2);
  const locales = normalizeLocale(options?.locale);
  return s1.localeCompare(s2, locales, { sensitivity: options?.sensitivity });
}

/**
 * Checks if two strings are equal
 */
export function equals(str1: string, str2: string): boolean {
  return ensureString(str1) === ensureString(str2);
}

/**
 * Checks if two strings are equal ignoring case
 */
export function equalsIgnoreCase(str1: string, str2: string): boolean {
  return ensureString(str1).toLowerCase() === ensureString(str2).toLowerCase();
}

/**
 * Checks if string is a palindrome
 */
export function isPalindrome(str: string): boolean {
  const s = ensureString(str).toLowerCase().replace(/[^a-z0-9]/g, '');
  if (s.length === 0) {
    return false;
  }
  const reversed = [...s].reverse().join('');
  return s === reversed;
}

/**
 * Checks if string contains only whitespace
 */
export function isWhitespace(str: string): boolean {
  const s = ensureString(str);
  return s.length > 0 && /^\s+$/.test(s);
}

/**
 * Checks if string has uppercase characters
 */
export function hasUpperCase(str: string): boolean {
  return /[A-Z]/.test(ensureString(str));
}

/**
 * Checks if string has lowercase characters
 */
export function hasLowerCase(str: string): boolean {
  return /[a-z]/.test(ensureString(str));
}

/**
 * Checks if string has digits
 */
export function hasDigits(str: string): boolean {
  return /\d/.test(ensureString(str));
}

/**
 * Checks if string contains special characters
 */
export function hasSpecialChars(str: string) {
  return /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(ensureString(str));
}
