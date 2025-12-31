/**
 * HTML, regex, SQL, and shell escaping utilities
 * Security-focused implementations to prevent injection attacks
 */

import { ensureString } from './internal/validation';

/**
 * HTML entity map for escaping
 */
const HTML_ESCAPE_MAP: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#x27;',
  '`': '&#x60;',
  '/': '&#x2F;'
};

/**
 * HTML entity map for unescaping
 */
const HTML_UNESCAPE_MAP: Record<string, string> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#x27;': "'",
  '&#39;': "'",
  '&#x60;': '`',
  '&#x2F;': '/',
  '&nbsp;': ' '
};

/**
 * Escapes HTML special characters to prevent XSS
 */
export function escapeHtml(str: string): string {
  const s = ensureString(str);
  return s.replace(/[&<>"'`/]/g, (char: string) => HTML_ESCAPE_MAP[char] ?? char);
}

/**
 * Unescapes HTML entities
 */
export function unescapeHtml(str: string): string {
  const s = ensureString(str);
  return s.replace(
    /&(?:amp|lt|gt|quot|#x27|#39|#x60|#x2F|nbsp);/g,
    (entity: string) => HTML_UNESCAPE_MAP[entity] ?? entity
  );
}

/**
 * Escapes special regex characters
 */
export function escapeRegex(str: string): string {
  const s = ensureString(str);
  return s.replace(/[-\\^$*+?.()|[\]{}]/g, '\\$&');
}

/**
 * Escapes string for use in SQL LIKE patterns
 * Note: Always use parameterized queries for SQL. This is for LIKE pattern escaping only.
 */
export function escapeSqlLike(str: string, escapeChar = '\\'): string {
  const s = ensureString(str);
  const escaped = escapeChar.replace(/[-\\^$*+?.()|[\]{}]/g, '\\$&');
  return s
    .replace(new RegExp(escaped, 'g'), escapeChar + escapeChar)
    .replace(/%/g, escapeChar + '%')
    .replace(/_/g, escapeChar + '_');
}

/**
 * Escapes string for shell command arguments
 * Security warning: Avoid constructing shell commands from user input when possible
 */
export function escapeShell(str: string): string {
  const s = ensureString(str);
  // Wrap in single quotes and escape any existing single quotes
  return "'" + s.replace(/'/g, "'\"'\"'") + "'";
}

/**
 * Escapes XML special characters
 */
export function escapeXml(str: string): string {
  const s = ensureString(str);
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Unescapes XML entities
 */
export function unescapeXml(str: string): string {
  const s = ensureString(str);
  return s
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&gt;/g, '>')
    .replace(/&lt;/g, '<')
    .replace(/&amp;/g, '&');
}

/**
 * Encodes string to Base64
 */
export function toBase64(str: string): string {
  const s = ensureString(str);
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(s, 'utf-8').toString('base64');
  }
  return btoa(unescape(encodeURIComponent(s)));
}

/**
 * Decodes string from Base64
 */
export function fromBase64(str: string): string {
  const s = ensureString(str);
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(s, 'base64').toString('utf-8');
  }
  return decodeURIComponent(escape(atob(s)));
}

/**
 * URL-safe Base64 encoding
 */
export function toBase64Url(str: string): string {
  return toBase64(str)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

/**
 * URL-safe Base64 decoding
 */
export function fromBase64Url(str: string): string {
  let s = ensureString(str)
    .replace(/-/g, '+')
    .replace(/_/g, '/');
  
  const padding = s.length % 4;
  if (padding > 0) {
    s += '='.repeat(4 - padding);
  }
  
  return fromBase64(s);
}

/**
 * Encodes string for URL
 */
export function encodeUrl(str: string): string {
  return encodeURIComponent(ensureString(str));
}

/**
 * Decodes URL-encoded string
 */
export function decodeUrl(str: string): string {
  return decodeURIComponent(ensureString(str));
}

/**
 * Encodes string to hexadecimal
 */
export function toHex(str: string): string {
  const s = ensureString(str);
  return s
    .split('')
    .map((char: string) => char.charCodeAt(0).toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Decodes hexadecimal string
 */
export function fromHex(str: string): string {
  const s = ensureString(str);
  if (s.length % 2 !== 0) {
    return '';
  }
  
  const result: string[] = [];
  for (let i = 0; i < s.length; i += 2) {
    const hex = s.slice(i, i + 2);
    const code = parseInt(hex, 16);
    if (isNaN(code)) {
      return '';
    }
    result.push(String.fromCharCode(code));
  }
  
  return result.join('');
}

/**
 * Converts string to ASCII codes
 */
export function toAsciiCodes(str: string): number[] {
  const s = ensureString(str);
  return s.split('').map((char: string) => char.charCodeAt(0));
}

/**
 * Converts ASCII codes to string
 */
export function fromAsciiCodes(codes: number[]): string {
  return codes.map((code: number) => String.fromCharCode(code)).join('');
}

/**
 * ROT13 encoding/decoding
 */
export function rot13(str: string): string {
  const s = ensureString(str);
  return s.replace(/[a-zA-Z]/g, (char: string) => {
    const base = char <= 'Z' ? 65 : 97;
    return String.fromCharCode(((char.charCodeAt(0) - base + 13) % 26) + base);
  });
}
